import { Component } from "@angular/core";

import { AppModule } from "src/app/configs/app.module";

@Component({
	selector: "app-info",
	templateUrl: "./info.page.html",
	styleUrls: ["./info.page.scss"],
	standalone: true,
	imports: [AppModule],
})
export class InfoPage {}
