import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PicklistItemBarcodePage } from "./picklist-item-barcode.page";

describe("PicklistItemBarcodePage", () => {
	let component: PicklistItemBarcodePage;
	let fixture: ComponentFixture<PicklistItemBarcodePage>;

	beforeEach(() => {
		fixture = TestBed.createComponent(PicklistItemBarcodePage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
