import { ComponentFixture, TestBed } from "@angular/core/testing";

import { NavitemsPage } from "./navitems.page";

describe("NavitemsPage", () => {
	let component: NavitemsPage;
	let fixture: ComponentFixture<NavitemsPage>;

	beforeEach(() => {
		fixture = TestBed.createComponent(NavitemsPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
