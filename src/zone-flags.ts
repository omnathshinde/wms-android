/**
 * Prevents Angular change detection from
 * running with certain Web Component callbacks
 */
// src/zone-flags.ts

/***************************************************************************************************
 * Zone JS is required by Angular itself.
 * These flags allow you to disable specific patches in Zone.js
 * (used by Angular change detection and async operations).
 ***************************************************************************************************/

// Declare your custom flag interface safely
interface ZoneFlags {
	__Zone_disable_requestAnimationFrame?: boolean;
	__Zone_disable_timers?: boolean;
	// You can add more flags if needed:
	// __Zone_disable_XHR?: boolean;
	// __Zone_disable_on_property?: boolean;
}

// Apply flags with proper typing instead of using `any`
(window as unknown as ZoneFlags).__Zone_disable_requestAnimationFrame = true;
(window as unknown as ZoneFlags).__Zone_disable_timers = true;
