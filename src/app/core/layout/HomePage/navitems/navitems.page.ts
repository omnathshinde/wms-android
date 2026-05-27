import { Component, inject } from "@angular/core";

import { AppModule } from "src/app/configs/app.module";
import { appNavigation, NavItem } from "src/app/configs/app.navigation";
import { AuthService } from "src/app/core/auth/auth.service";

@Component({
	selector: "app-navitems",
	templateUrl: "./navitems.page.html",
	styleUrls: ["./navitems.page.scss"],
	standalone: true,
	imports: [AppModule],
})
export class NavitemsPage {
	private readonly authService = inject(AuthService);
	authAccess: string[] = [];
	appMenus: NavItem[] = [];

	constructor() {
		this.authAccess = this.authService.getAccess() || [];
		this.appMenus = this.filterMenus(appNavigation);
	}

	private filterMenus(menus: NavItem[]): NavItem[] {
		return menus.filter((item) => {
			return this.authAccess.some((access) => access.trim().toLowerCase() === item.access?.trim().toLowerCase());
		});
	}
}
