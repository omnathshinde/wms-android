import { Component, inject, InjectionToken } from "@angular/core";
import { Router } from "@angular/router";
import { IonApp } from "@ionic/angular/standalone";

import { AppModule } from "src/app/configs/app.module";
import { StateService } from "src/app/core/shared/state.service";
import { UiStateService } from "src/app/core/shared/ui-state.service";
import { AppConfig } from "src/app/interfaces/common/AppConfig";

export const APP_CONFIG = new InjectionToken<AppConfig>("app.config");
export const API_URL = new InjectionToken<string>("api.url");

@Component({
	selector: "app-root",
	standalone: true,
	templateUrl: "./app.page.html",
	styleUrls: ["./app.page.scss"],
	imports: [IonApp, AppModule],
})
export class AppPage {
	private readonly router = inject(Router);
	private readonly apiState = inject(StateService);
	private readonly uiState = inject(UiStateService);

	readonly loading = this.apiState.loading;
	readonly uiLoading = this.uiState.loading;
}
