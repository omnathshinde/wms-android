import { Component } from "@angular/core";

import { AppModule } from "src/app/configs/app.module";

@Component({
	selector: "app-table",
	templateUrl: "./table.page.html",
	styleUrls: ["./table.page.scss"],
	standalone: true,
	imports: [AppModule],
})
export class TablePage {}
