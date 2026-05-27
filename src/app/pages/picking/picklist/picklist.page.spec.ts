import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PicklistPage } from "./picklist.page";

describe("PicklistPage", () => {
	let component: PicklistPage;
	let fixture: ComponentFixture<PicklistPage>;

	beforeEach(() => {
		fixture = TestBed.createComponent(PicklistPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
