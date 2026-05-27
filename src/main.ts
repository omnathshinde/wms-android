import { bootstrapApplication } from "@angular/platform-browser";
import { register } from "swiper/element/bundle";

import { appConfig } from "src/app/app.config";
import { AppPage } from "src/app/app.page";

register();
bootstrapApplication(AppPage, appConfig)
	.then(() => {
		const splash = document.getElementById("splash");
		if (splash) splash.remove();
	})
	.catch((err) => console.error(err));
