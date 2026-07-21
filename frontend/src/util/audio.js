export const playAudio = ({text= "", onEnd }) => {
    if(!window.speechSynthesis) {
        console.error("Speech Synthesis not supported in this browser.");
        onEnd?.();
        return;
    }
    let utterence =  new SpeechSynthesisUtterance(text);
    utterence.lang = "en-US";
    utterence.rate = 1;
    utterence.volume = 1;
    utterence.pitch = 1;

    utterence.onend = () => {
        onEnd?.();
    };

    window.speechSynthesis.cancel(); //stop previous speech
    window.speechSynthesis.speak(utterence);

    
}