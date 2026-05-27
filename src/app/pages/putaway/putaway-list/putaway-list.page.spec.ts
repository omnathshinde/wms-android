import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PutawayListPage } from "./putaway-list.page";

describe("PutawayListPage", () => {
	let component: PutawayListPage;
	let fixture: ComponentFixture<PutawayListPage>;

	beforeEach(() => {
		fixture = TestBed.createComponent(PutawayListPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
