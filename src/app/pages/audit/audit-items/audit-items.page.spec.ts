import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AuditItemsPage } from "./audit-items.page";

describe("AuditItemsPage", () => {
	let component: AuditItemsPage;
	let fixture: ComponentFixture<AuditItemsPage>;

	beforeEach(() => {
		fixture = TestBed.createComponent(AuditItemsPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it("should create", () => {
		expect(component).toBeTruthy();
	});
});
