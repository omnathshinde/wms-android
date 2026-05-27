import { Component } from "@angular/core";

import { AppModule } from "src/app/configs/app.module";

@Component({
	selector: "app-putaway",
	templateUrl: "./putaway.page.html",
	styleUrls: ["./putaway.page.scss"],
	standalone: true,
	imports: [AppModule],
})
export class PutawayPage {}
