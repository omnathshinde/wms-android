import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PicklistItemPage } from "./picklist-item.page";

describe("PicklistItemPage", () => {
	let component: PicklistItemPage;
	let fixture: ComponentFixture<PicklistItemPage>;

	beforeEach(() => {
		fixture = TestBed.createComponent(PicklistItemPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
