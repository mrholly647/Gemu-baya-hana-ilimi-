// GEMU BAYA HANA ILIMI
// WEBSITE-WIDE LESSON SEARCH

document.addEventListener("DOMContentLoaded", function () {

    console.log("Gemu Baya Hana Ilimi ya fara aiki!");

    const search = document.getElementById("lessonSearch");

    if (!search) return;

        const lessons = [
        {
            title: "Parts of Speech",
            keywords: "parts of speech noun pronoun verb adjective adverb preposition conjunction interjection",
            url: "parts-of-speech.html"
        },
        {
            title: "Pronouns",
            keywords: "pronoun pronouns personal reflexive possessive demonstrative interrogative relative indefinite reciprocal",
            url: "parts-of-speech.html#pronouns"
        },
        {
            title: "Verbs",
            keywords: "verb verbs action auxiliary helping main modal transitive intransitive regular irregular finite nonfinite tense aspect voice phrasal gerund infinitive",
            url: "parts-of-speech.html#verbs"
        },
        {
            title: "Adjectives",
            keywords: "adjective adjectives descriptive quantitative numeral demonstrative possessive interrogative distributive proper compound degrees comparison comparative superlative",
            url: "parts-of-speech.html#adjectives"
        },
        {
            title: "Adverbs",
            keywords: "adverb adverbs manner time place frequency degree position formation",
            url: "parts-of-speech.html#adverbs"
        },
        {
            title: "Prepositions",
            keywords: "preposition prepositions time place direction movement position under over in on at between among into through across",
            url: "parts-of-speech.html#prepositions"
        },
        {
            title: "Conjunctions",
            keywords: "conjunction conjunctions coordinating subordinating correlative and but or because although since unless while so fanboys",
            url: "parts-of-speech.html#conjunctions"
        },
        {
            title: "English Grammar",
            keywords: "english grammar sentence tenses language",
            url: "grammar.html"
        },
        {
            title: "Government Studies",
            keywords: "government democracy constitution politics citizenship",
            url: "government.html"
        }
    ];
        

    search.addEventListener("input", function () {

        const word = search.value.toLowerCase().trim();

        let oldResults = document.getElementById("searchResults");

        if (oldResults) oldResults.remove();

        if (word === "") return;

        const results = lessons.filter(function (lesson) {
            return (
                lesson.title.toLowerCase().includes(word) ||
                lesson.keywords.includes(word)
            );
        });

        const resultBox = document.createElement("div");
        resultBox.id = "searchResults";
        resultBox.style.background = "white";
        resultBox.style.padding = "15px";
        resultBox.style.margin = "10px";
        resultBox.style.borderRadius = "8px";

        if (results.length > 0) {

            results.forEach(function (lesson) {

                const link = document.createElement("a");
                link.href = lesson.url;
                link.textContent = lesson.title;
                link.style.display = "block";
                link.style.padding = "12px";
                link.style.color = "#123b75";
                link.style.fontWeight = "bold";

                resultBox.appendChild(link);

            });

        } else {

            resultBox.textContent = "Ba a sami wannan darasi ba.";

        }

        search.insertAdjacentElement("afterend", resultBox);

    });

});
