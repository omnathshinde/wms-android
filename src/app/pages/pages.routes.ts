import { Routes } from "@angular/router";

import { AuditPage } from "src/app/pages/audit/audit.page";
import { AuditItemsPage } from "src/app/pages/audit/audit-items/audit-items.page";
import { PicklistPage } from "src/app/pages/picking/picklist/picklist.page";
import { PutawayPage } from "src/app/pages/putaway/putaway.page";

import { PicklistItemPage } from "./picking/picklist-item/picklist-item.page";
import { PicklistItemBarcodePage } from "./picking/picklist-item-barcode/picklist-item-barcode.page";

export const PagesRoutes: Routes = [
	{
		path: "putaway",
		component: PutawayPage,
		children: [
			{
				path: "item",
				loadComponent: () =>
					import("src/app/pages/putaway/putaway-item/putaway-item.page").then((m) => m.PutawayItemPage),
			},
			{
				path: "list",
				loadComponent: () =>
					import("src/app/pages/putaway/putaway-list/putaway-list.page").then((m) => m.PutawayListPage),
			},
			{ path: "", redirectTo: "item", pathMatch: "full" },
		],
	},
	{
		path: "location-transfer",
		component: PutawayPage,
		children: [
			{
				path: "item",
				loadComponent: () =>
					import("src/app/pages/putaway/putaway-item/putaway-item.page").then((m) => m.PutawayItemPage),
			},
			{
				path: "list",
				loadComponent: () =>
					import("src/app/pages/putaway/putaway-list/putaway-list.page").then((m) => m.PutawayListPage),
			},
			{ path: "", redirectTo: "item", pathMatch: "full" },
		],
	},
	{
		path: "picklist",
		children: [
			{
				path: "",
				component: PicklistPage,
			},
			{
				path: ":id",
				component: PicklistItemPage,
			},
			{
				path: "items/:id",
				component: PicklistItemBarcodePage,
			},
			{ path: "", redirectTo: "", pathMatch: "full" },
		],
	},
	{
		path: "audit",
		children: [
			{
				path: "",
				component: AuditPage,
			},
			{
				path: ":id",
				component: AuditItemsPage,
			},
			{ path: "", redirectTo: "", pathMatch: "full" },
		],
	},
];
