import { Component, inject, Input } from "@angular/core";
import { ModalController } from "@ionic/angular";

import { AppModule } from "src/app/configs/app.module";

@Component({
	selector: "app-confirm",
	templateUrl: "./confirm.page.html",
	styleUrls: ["./confirm.page.scss"],
	standalone: true,
	providers: [ModalController],
	imports: [AppModule],
})
export class ConfirmPage {
	@Input() title = "Confirm Action";
	@Input() text = "Are you sure?";

	private modalCtrl = inject(ModalController);

	confirm() {
		this.modalCtrl.dismiss(true);
	}

	cancel() {
		this.modalCtrl.dismiss(false);
	}
}
