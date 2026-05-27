import { Component, inject, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { IonInput } from "@ionic/angular/standalone";
import { ToastrService } from "ngx-toastr";

import { AppModule } from "src/app/configs/app.module";
import { ApiResponse } from "src/app/interfaces/common/ApiResponse";
import { ShelfDTO } from "src/app/interfaces/models/ShelfDTO";
import { PutawayService } from "src/app/services/putaway.service";
import { ShelfService } from "src/app/services/shelf.service";

interface Location {
	id: number;
	name: string;
}
@Component({
	selector: "app-putaway-item",
	templateUrl: "./putaway-item.page.html",
	styleUrls: ["./putaway-item.page.scss"],
	standalone: true,
	imports: [AppModule],
})
export class PutawayItemPage implements OnInit {
	private fb = inject(FormBuilder);
	private toastr = inject(ToastrService);
	private shelfService = inject(ShelfService);
	private putawayService = inject(PutawayService);

	@ViewChild("locationInput") locationInput!: IonInput;
	@ViewChild("materialInput") materialInput!: IonInput;

	sletionLocation: ShelfDTO | Location | any | null = null;

	form = this.fb.group({
		locationBarcode: ["", Validators.required],
		materialBarcode: ["", Validators.required],
	});

	ngOnInit() {
		this.onFocus("location");
	}

	onFocus(field: "location" | "material"): void {
		if (field === "location") {
			setTimeout(() => this.locationInput.setFocus(), 200);
		} else if (field === "material") {
			setTimeout(() => this.materialInput.setFocus(), 200);
		}
	}

	onScanLocation(): void {
		const barcode = this.form.value.locationBarcode?.trim();
		if (!barcode) {
			this.toastr.error("Enter a valid location barcode");
			this.onFocus("location");
			return;
		}

		this.shelfService.search(`status=1&barcode=${barcode}`).subscribe({
			next: (res: ApiResponse<ShelfDTO[]>) => {
				const loc = res.rows?.[0] ?? null;
				if (loc) {
					this.sletionLocation = loc;
					this.onFocus("material");
				} else {
					this.toastr.error("Location not found");
					this.form.patchValue({ locationBarcode: "" });
					this.onFocus("location");
				}
			},
			error: () => {
				this.form.patchValue({ locationBarcode: "" });
			},
		});
	}

	onScanMaterial() {
		if (!this.sletionLocation) {
			this.toastr.warning("Please scan a valid location first");
			this.onFocus("location");
			return;
		}

		const barcodeValue = this.form.value.materialBarcode?.trim();
		if (!barcodeValue) {
			this.toastr.warning("Please scan a valid material barcode");
			return;
		}

		const barcodes = barcodeValue
			.split(/[\s,/\n]+/)
			.map((b) => b.trim())
			.filter((b) => b);
		const payload = {
			barcodes,
			shelfId: this.sletionLocation.id,
			shelfName: this.sletionLocation.name,
		};

		this.putawayService.bulkUpload(payload).subscribe({
			next: () => {
				this.toastr.success(`${barcodes.length} material(s) put away successfully`);
				this.form.patchValue({ materialBarcode: "" });
				this.onFocus("material");
			},
			error: () => {
				this.form.patchValue({ materialBarcode: "" });
				this.onFocus("material");
			},
		});
	}

	onReset(): void {
		this.form.reset();
		this.sletionLocation = null;
		this.onFocus("location");
	}
}
