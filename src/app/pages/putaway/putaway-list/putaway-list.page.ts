import { Component, inject, OnInit, ViewChild } from "@angular/core";
import { MatTableDataSource } from "@angular/material/table";
import { IonModal } from "@ionic/angular";
import { RefresherCustomEvent } from "@ionic/angular/standalone";
import { ToastrService } from "ngx-toastr";

import { AppComponent } from "src/app/configs/app.component";
import { AppModule } from "src/app/configs/app.module";
import { ApiResponse } from "src/app/interfaces/common/ApiResponse";
import { InwardDTO } from "src/app/interfaces/models/InwardDTO";
import { InwardService } from "src/app/services/inward.service";

@Component({
	selector: "app-putaway-list",
	templateUrl: "./putaway-list.page.html",
	styleUrls: ["./putaway-list.page.scss"],
	standalone: true,
	imports: [AppModule, ...AppComponent],
})
export class PutawayListPage implements OnInit {
	query = "";
	limit = 5;
	offset = 0;
	totalListCount = 0;
	listCountLabel = "Total Records: 0 to 0 of 0";

	displayedColumns: string[] = ["srNo", "barcode", "action"];
	dataSource = new MatTableDataSource<InwardDTO>([]);

	@ViewChild("infoModal") infoModal!: IonModal;
	selectedItem: InwardDTO | null = null;
	isModalOpen = false;

	inwardService = inject(InwardService);
	toastr = inject(ToastrService);

	ngOnInit() {
		this.getData();
	}

	getData() {
		this.query = `status=1&offset=${this.offset}&limit=${this.limit}&inStock=1&isPutAway=false&qcStatus=Approved`;
		this.inwardService.getAll<InwardDTO>(this.query).subscribe({
			next: (res: ApiResponse<InwardDTO>) => {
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

	onInfo(element: InwardDTO): void {
		this.selectedItem = element;
		this.isModalOpen = true;
	}

	closeModal(): void {
		this.isModalOpen = false;
		this.selectedItem = null;
	}
}
