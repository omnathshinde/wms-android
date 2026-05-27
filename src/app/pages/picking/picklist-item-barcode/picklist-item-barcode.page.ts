import { Component, inject, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from "@angular/router";
import { IonModal } from "@ionic/angular";
import { RefresherCustomEvent } from "@ionic/angular/standalone";
import { ToastrService } from "ngx-toastr";

import { AppComponent } from "src/app/configs/app.component";
import { AppModule } from "src/app/configs/app.module";
import { PicklistItemBarcodeService } from "src/app/services/picklistItemBarcode.service";

@Component({
	selector: "app-picklist-item-barcode",
	templateUrl: "./picklist-item-barcode.page.html",
	styleUrls: ["./picklist-item-barcode.page.scss"],
	standalone: true,
	imports: [AppModule, ...AppComponent],
})
export class PicklistItemBarcodePage implements OnInit {
	query = "";
	limit = 5;
	offset = 0;
	totalListCount = 0;
	listCountLabel = "Total Records: 0 to 0 of 0";

	displayedColumns: string[] = ["srNo", "barcode", "action"];
	dataSource = new MatTableDataSource<any>([]);

	@ViewChild("infoModal") infoModal!: IonModal;
	selectedItem: any | null = null;
	isModalOpen = false;

	picklistItemId: any;

	fb = inject(FormBuilder);
	toastr = inject(ToastrService);
	router = inject(Router);
	route = inject(ActivatedRoute);
	picklistItemBarcodeService = inject(PicklistItemBarcodeService);

	sletionLocation: Location | any | null = null;

	form = this.fb.group({
		barcode: ["", Validators.required],
	});

	ngOnInit() {
		this.picklistItemId = this.route.snapshot.paramMap.get("id")!;
		this.getData();
	}

	getData() {
		this.query = `status=1&picklistItemId=${this.picklistItemId}`;
		this.picklistItemBarcodeService.search(this.query).subscribe({
			next: (res) => {
				if (res.count === 0) {
					this.toastr.warning("Data Not Found");
					this.dataSource.data = [];
					this.totalListCount = 0;
				} else {
					this.dataSource.data = res.rows;
					this.totalListCount = res.count;
				}
				this.updateCount();
			},
		});
	}

	nextPage() {
		if (this.offset + this.limit < this.totalListCount) {
			this.offset += this.limit;
			this.getData();
		}
	}

	prevPage() {
		if (this.offset > 0) {
			this.offset -= this.limit;
			this.getData();
		}
	}

	updateCount() {
		const from = this.totalListCount ? this.offset + 1 : 0;
		const to = Math.min(this.offset + this.limit, this.totalListCount);
		this.listCountLabel = `Total Records: ${from} to ${to} of ${this.totalListCount}`;
	}

	handleRefresh(event: RefresherCustomEvent) {
		this.limit = 5;
		this.offset = 0;
		this.totalListCount = 0;
		setTimeout(() => {
			(event.target as HTMLIonRefresherElement).complete().then(() => {
				this.getData();
			});
		}, 2000);
		this.getData();
	}

	onInfo(element: any): void {
		this.selectedItem = element;
		this.isModalOpen = true;
	}

	closeModal(): void {
		this.isModalOpen = false;
		this.selectedItem = null;
	}

	onAction(element: any) {
		this.picklistItemBarcodeService.delete(element.id).subscribe({
			next: (res) => {
				this.toastr.success(res.message);
				this.getData();
			},
		});
	}
}
