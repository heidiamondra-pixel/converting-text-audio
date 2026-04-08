
const bouton = document.querySelector('button'); 
let select = document.querySelector('select');   
const textarea = document.querySelector('textarea');
let speech = new SpeechSynthesisUtterance(); 
let voices = []; 
bouton.addEventListener('click', function() {
    speech.text = textarea.value;
    window.speechSynthesis.speak(speech);
});
window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
    speech.voice = voices[0];
    voices.forEach((voice, i) => {
        select.options[i] = new Option(voice.name, i);
    });
};
select.addEventListener('change', () => {
    speech.voice = voices[select.value];
});

