import { Injectable } from "@angular/core";

@Injectable({
	providedIn: "root",
})
export class SpeechService {
	private synth = window.speechSynthesis;

	speak(text: string, lang = "en-IN"): void {
		this.synth.cancel();
		const utterance = new SpeechSynthesisUtterance(text);
		utterance.lang = lang;
		this.synth.speak(utterance);
	}

	stop(): void {
		this.synth.cancel();
	}

	pause(): void {
		this.synth.pause();
	}

	resume(): void {
		this.synth.resume();
	}

	isSpeaking(): boolean {
		return this.synth.speaking;
	}
}
