const textInput = document.querySelector('#textInput');
const wordCount = document.querySelector('#wordCount');
const charCount = document.querySelector('#charCount');
const clearbtn = document.querySelector('#clear');

textInput.addEventListener('input' , () => {
    const text = textInput.value;

    charCount.innerText = text.replace(/\s/g , "").length;

  const words = text.trim() === "" ? 0 :text.trim().split(/\s+/).length;

  wordCount.innerText = words;

})

clearbtn.addEventListener('click' , () => {
    textInput.value = "";
    charCount.innerText = "0";
    wordCount.innerText = "0";
})