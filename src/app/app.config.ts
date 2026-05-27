import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { ApplicationConfig } from "@angular/core";
import { provideAnimations } from "@angular/platform-browser/animations";
import { PreloadAllModules, provideRouter, withPreloading } from "@angular/router";
import { provideIonicAngular } from "@ionic/angular/standalone";
import { provideToastr } from "ngx-toastr";
import { register } from "swiper/element/bundle";

import { API_URL, APP_CONFIG } from "src/app/app.page";
import { routes } from "src/app/app.routes";
import { IONIC_PROVIDERS } from "src/app/configs/ionic.config";
import { AuthInterceptor } from "src/app/core/auth/auth.interceptor";
import { ErrorInterceptor } from "src/app/core/interceptors/error.interceptor";
import { LoadingInterceptor } from "src/app/core/interceptors/loading.interceptor";
import { environment } from "src/environments/environment";

register();
export const appConfig: ApplicationConfig = {
	providers: [
		...IONIC_PROVIDERS,
		provideRouter(routes, withPreloading(PreloadAllModules)),
		provideHttpClient(withInterceptors([AuthInterceptor, LoadingInterceptor, ErrorInterceptor])),
		provideAnimations(),
		provideIonicAngular(),
		provideToastr({
			positionClass: "toast-top-right",
			timeOut: 1000,
			tapToDismiss: true,
			preventDuplicates: true,
		}),
		{ provide: APP_CONFIG, useValue: environment },
		{ provide: API_URL, useValue: environment.apiUrl },
	],
};
