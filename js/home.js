/*
    The home page: the converter at the top, and the button that starts the video.

    core.js is the file the extension uses, copied here by a workflow in the MatTalX
    repository, so what a visitor sees converted is what they would get once installed.
    The settings are the extension's defaults too: the math has to be between '$' signs.
*/

"use strict";

import { convert } from "./core.js";

const input = document.getElementById("try_in");
const output = document.getElementById("try_out");
const hint = document.getElementById("try_hint");
const copyButton = document.getElementById("try_copy");

const settings = {mathMode : false, mathFont : true, adjustSpaces : true, customCommands : []};

// A command is wrong until its last letter is typed, so the hint waits for a pause
const pause = 900;
let hintTimer;
let copyTimer;

function hintFor(errors) {
    // The first thing that went wrong, in words for someone who has never seen MatTalX
    const first = errors.trim().split("\n")[0].trim();
    if (first === "") {
        return "";
    };
    if (errors.includes("Out of math mode")) {
        return "Put the math between $ signs, like $\\alpha$.";
    };
    if (errors.includes("Math mode was not closed")) {
        return "Close the math with a second $ sign.";
    };
    return "MatTalX could not convert " + first;
};

function update() {
    const result = convert(input.value + " ", settings);
    output.textContent = result.text.replace(/ $/, "");
    clearTimeout(hintTimer);
    const message = hintFor(result.errors);
    if (message === "") {
        hint.textContent = "";
    } else {
        hintTimer = setTimeout(() => { hint.textContent = message; }, pause);
    };
};

async function copyOutput() {
    try {
        await navigator.clipboard.writeText(output.textContent);
        copyButton.textContent = "Copied!";
    } catch (err) {
        // The browser would not allow it, so the text is selected, ready for Ctrl+C
        window.getSelection().selectAllChildren(output);
        copyButton.textContent = "Selected";
    };
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { copyButton.textContent = "Copy"; }, 2500);
};

input.addEventListener("input", update);
copyButton.addEventListener("click", copyOutput);
for (const example of document.getElementsByClassName("example")) {
    example.addEventListener("click", () => {
        input.value = example.dataset.text;
        update();
    });
};
// A browser going back to this page can put back what was written here
update();


// The big button over the poster, instead of the video's own controls until it plays. In
// the HTML it is the other way around, so without this file the video can still be played
const video = document.getElementById("promo");
const play = document.getElementById("play");
play.hidden = false;
video.controls = false;
play.addEventListener("click", () => video.play());
video.addEventListener("play", () => {
    play.hidden = true;
    video.controls = true;
}, {once: true});
