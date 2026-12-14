

import { wasteDictionary } from "./wasteDictionary.js";

export function answerWasteQuestion(question) {

    // Step 1: Normalize the user's input
    const words = question
        .toLowerCase()
        .trim()
        .replace(/[^\w\s]/g, " ")
        .replace(/\s+/g, " ")
        .split(" ")
        .filter(word => word.length > 0);

    // Step 2: Generate n-grams, starting with the longest phrases
    for (let size = Math.min(words.length, 4); size >= 1; size--) {

        // Step 3: Slide a window across the words
        for (let i = 0; i <= words.length - size; i++) {

            // Step 4: Create the current phrase
            const phrase = words.slice(i, i + size).join(" ");

            // Step 5: Look up the phrase in the dictionary
            if (phrase && Object.hasOwn(wasteDictionary, phrase)) {
                return {"destination": wasteDictionary[phrase], "userItem": phrase};
            }
        }
    }

    // Step 6: No matching item was found
    return {"destination": "unknown", "userItem": question};
}
