import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PutawayPage } from "./putaway.page";

describe("PutawayPage", () => {
	let component: PutawayPage;
	let fixture: ComponentFixture<PutawayPage>;

	beforeEach(() => {
		fixture = TestBed.createComponent(PutawayPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
