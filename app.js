document.addEventListener("DOMContentLoaded",function(){
    const input = document.querySelector("textarea");
    const characterConut = document.querySelector("#characterConut");
     const wordsConut = document.querySelector("#wordConut");
    const sentencesConut = document.querySelector("#sentenceConut");

    input.addEventListener("input",function(){
      const text = input.value.trim();

      characterConut.textContent = text.length;


      const words = text.split(/\s+/).filter(word => word.length > 0);
          wordsConut.textContent = words.length

       const sentences =  text.split(/[.!?]+/).filter(sentence => sentence.length > 0);
          sentencesConut.textContent = sentences.length   

    });

});