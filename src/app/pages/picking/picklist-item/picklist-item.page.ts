import { Component, inject, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { MatTableDataSource } from "@angular/material/table";
import { ActivatedRoute, Router } from "@angular/router";
import { IonInput, IonModal, ModalController } from "@ionic/angular";
import { RefresherCustomEvent } from "@ionic/angular/standalone";
import { ToastrService } from "ngx-toastr";

import { ConfirmPage } from "src/app/components/confirm/confirm.page";
import { AppComponent } from "src/app/configs/app.component";
import { AppModule } from "src/app/configs/app.module";
import { PicklistService } from "src/app/services/picklist.service";
import { PicklistItemService } from "src/app/services/picklistItem.service";

@Component({
	selector: "app-picklist-item",
	templateUrl: "./picklist-item.page.html",
	styleUrls: ["./picklist-item.page.scss"],
	standalone: true,
	providers: [ModalController],
	imports: [AppModule, ...AppComponent],
})
export class PicklistItemPage implements OnInit {
	query = "";
	limit = 5;
	offset = 0;
	totalListCount = 0;
	listCountLabel = "Total Records: 0 to 0 of 0";

	displayedColumns: string[] = ["srNo", "barcode", "mQty", "pQty"];
	dataSource = new MatTableDataSource<any>([]);

	@ViewChild("infoModal") infoModal!: IonModal;
	selectedItem: any | null = null;
	isModalOpen = false;

	picklistId: any;

	fb = inject(FormBuilder);
	toastr = inject(ToastrService);
	router = inject(Router);
	route = inject(ActivatedRoute);
	picklistService = inject(PicklistService);
	picklistItemService = inject(PicklistItemService);
	modalCtrl = inject(ModalController);

	@ViewChild("barcodeInput") barcodeInput!: IonInput;

	sletionLocation: Location | any | null = null;

	form = this.fb.group({
		barcode: ["", Validators.required],
	});

	ngOnInit() {
		this.picklistId = this.route.snapshot.paramMap.get("id")!;
		this.onFocus();
		this.getData();
	}

	getData() {
		this.query = `status=1&picklistId=${this.picklistId}`;
		this.picklistItemService.getAll(this.query).subscribe({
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

	getSomeClass(element: any) {
		if (element.materialQuantity === element.pickedQuantity) {
			return "background-color: lightgreen";
		}
		if (element.materialQuantity > element.pickedQuantity && element.pickedQuantity != 0) {
			return "background-color: lightyellow";
		}
		return "";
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
		this.router.navigate(["picklist/items", element.id]);
	}

	closeModal(): void {
		this.isModalOpen = false;
		this.selectedItem = null;
	}

	onAction(element: any) {
		this.router.navigate(["picklist", element.id]);
	}

	onFocus(): void {
		setTimeout(() => this.barcodeInput.setFocus(), 100);
	}

	onScan(): void {
		const value = this.form.value.barcode?.trim();
		if (!value) {
			this.toastr.warning("Please scan a valid barcode");
			this.onFocus();
			return;
		}
		const barcodes = value
			.split(/[\s/,\n]+/)
			.map((b: any) => b.trim())
			.filter((b: any) => b.length > 0);

		const payload = {
			barcodes,
			picklistId: this.picklistId,
		};
		this.picklistItemService.bulkUpload(payload).subscribe({
			next: (res: any) => {
				this.form.reset();
				const { created, restored, skipped, details }: any = res;
				if (res.picklistStatus == "Completed") {
					if (skipped != 0) {
						this.toastr.error("Some barcode are skipped due to pick quantity is excideed");
					} else this.onSubmit();
				}
				if (created === 0 && restored === 0 && skipped > 0) {
					this.toastr.info(
						`All ${skipped} barcodes were skipped. Reason: ${details.skippedBarcodes[0].reason}`,
					);
				} else if (created > 0 || restored > 0) {
					this.toastr.success(`${created + restored} barcode(s) added, ${skipped} skipped.`);
				} else {
					this.toastr.info("No barcodes were processed.");
				}
				this.getData();
			},
		});
	}

	onReset() {
		this.form.reset();
		this.onFocus();
		this.getData();
	}

	async onSubmit() {
		const payload = { picklistStatus: "Completed" };

		const modal = await this.modalCtrl.create({
			component: ConfirmPage,
			breakpoints: [0, 0.4, 0.75], // 👈 defines the sheet snap points
			initialBreakpoint: 0.4, // 👈 starts halfway up the screen
			handle: true, // 👈 adds a drag handle
			cssClass: "confirm-sheet", // optional custom class
			componentProps: {
				title: "Submit Picklist",
				text: "Are you sure you want to complete this picklist?",
			},
			backdropDismiss: false,
		});

		await modal.present();
		const { data } = await modal.onWillDismiss();

		if (data) {
			this.picklistService.update(this.picklistId, payload).subscribe({
				next: () => {
					this.toastr.success("Picklist Completed Successfully");
					this.router.navigate(["picklist"]);
				},
			});
		}
		this.getData();
	}
}
