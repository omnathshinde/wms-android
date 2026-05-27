import { Component, inject } from "@angular/core";
import { ToastrService } from "ngx-toastr";

import { AppModule } from "src/app/configs/app.module";
import { AuthService } from "src/app/core/auth/auth.service";

@Component({
	selector: "app-profile",
	templateUrl: "./profile.page.html",
	styleUrls: ["./profile.page.scss"],
	standalone: true,
	imports: [AppModule],
})
export class ProfilePage {
	private auth = inject(AuthService);
	private toastr = inject(ToastrService);

	name = this.auth.getUser()?.username || "John Doe";
	role = this.auth.getUser()?.role || "Employee";
	site = this.auth.getUser()?.site || "";

	onLogout() {
		this.auth.logout();
	}
}
