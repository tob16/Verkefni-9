import { el } from "./lib/elements.js";
import { sleep } from "./lib/helpers.js";

const artSearcher = document.querySelector(".art-searcher");

const statusElement = el("p", {}, "Sláðu inn leitarorð til að byrja");
const resultsElement = el("ul");
const resultElement = el("div", {}, statusElement, resultsElement);

const inputElement = document.createElement("input");
inputElement.setAttribute("name", "query");

function empty(element) {
  element.innerHTML = "";
}

/**
 * 
 * @param {Event} e Form submit event.
 */
async function onSubmitHandler(e) {
    e.preventDefault();
    empty(resultsElement);

    const query = inputElement.value;
    debugger
    statusElement.textContent = `Leita að ${query}...`;

    await sleep(2);

    statusElement.textContent = `Leitarniðurstöður fyrir ${query}:`;

    const resultItem = el("li", {}, query);
    resultsElement.appendChild(resultItem);
}

const formElement = el(
    "form", 
    { submit: onSubmitHandler }, 
    el("label", {}, "leitarorð"), 
    inputElement, 
    el ("button", {type: "submit"}, "leita")
);


artSearcher?.appendChild(formElement);
artSearcher?.appendChild(resultElement);
