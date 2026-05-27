import { Component, Input } from "@angular/core";

import { AppModule } from "src/app/configs/app.module";

@Component({
	selector: "app-header",
	templateUrl: "./header.page.html",
	styleUrls: ["./header.page.scss"],
	standalone: true,
	imports: [AppModule],
})
export class HeaderPage {
	@Input() title = "";
}
