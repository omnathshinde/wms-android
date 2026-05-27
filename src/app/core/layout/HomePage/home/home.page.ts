import { Component, inject } from "@angular/core";
import { ToastrService } from "ngx-toastr";

import { AppComponent } from "src/app/configs/app.component";
import { AppModule } from "src/app/configs/app.module";
import { appNavigation, NavItem } from "src/app/configs/app.navigation";
import { AuthService } from "src/app/core/auth/auth.service";

@Component({
	selector: "app-home",
	templateUrl: "./home.page.html",
	styleUrls: ["./home.page.scss"],
	imports: [AppModule, ...AppComponent],
})
export class HomePage {
	private readonly authService = inject(AuthService);
	private readonly toastr = inject(ToastrService);

	name = this.authService.getUser()?.username || "John Doe";
	role = this.authService.getUser()?.role || "Employee";
	authAccess: string[] = [];
	appMenus: NavItem[] = [];
	activeTab: "menu" | "profile" = "menu"; // Default tab

	constructor() {
		this.authAccess = this.authService.getAccess() || [];
		this.appMenus = this.filterMenus(appNavigation);
	}

	switchTab(tab: "menu" | "profile") {
		this.activeTab = tab;
	}

	private filterMenus(menus: NavItem[]): NavItem[] {
		return menus.filter((item) => !item.access || this.authAccess.includes(item.access));
	}

	onLogout() {
		this.authService.logout();
	}
}
