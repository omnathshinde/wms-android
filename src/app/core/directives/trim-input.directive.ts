import { Directive, ElementRef, HostListener, inject } from "@angular/core";

@Directive({
	selector: "[appTrimInput]",
})
export class TrimInputDirective {
	private el = inject(ElementRef<HTMLInputElement>);

	@HostListener("input")
	onInput(): void {
		const element = this.el.nativeElement;
		if (typeof element.value === "string") {
			element.value = element.value.trim();
		}
	}
}
