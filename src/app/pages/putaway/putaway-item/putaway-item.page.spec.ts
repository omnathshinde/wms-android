import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PutawayItemPage } from "./putaway-item.page";

describe("PutawayItemPage", () => {
	let component: PutawayItemPage;
	let fixture: ComponentFixture<PutawayItemPage>;

	beforeEach(() => {
		fixture = TestBed.createComponent(PutawayItemPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
