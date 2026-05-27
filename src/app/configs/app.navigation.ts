// core/layout/navigation.config.ts
export interface NavItem {
	label: string;
	icon: string;
	color: string;
	route: string;
	access?: string;
	children?: NavItem[];
}

export const appNavigation: NavItem[] = [
	{
		access: "Putaway Details",
		label: "Putaway",
		icon: "swap-horizontal-outline",
		color: "primary",
		route: "putaway/item",
	},
	{
		access: "Picking Details",
		label: "Picking",
		icon: "list-outline",
		color: "success",
		route: "picklist",
	},
	{
		access: "Audit Details",
		label: "Audit",
		icon: "clipboard-outline",
		color: "danger",
		route: "audit",
	},
];
