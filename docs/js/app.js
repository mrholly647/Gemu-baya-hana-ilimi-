// GEMU BAYA HANA ILIMI - IMPROVED WEBSITE SEARCH

document.addEventListener("DOMContentLoaded", function () {
    const search = document.getElementById("lessonSearch");
    if (!search) return;

    const lessons = [
        {title:"English Grammar", keywords:"english grammar turanci nahawu sentence tenses language", url:"grammar.html"},
        {title:"Parts of Speech", keywords:"noun pronoun verb adjective adverb preposition conjunction interjection rukunin kalmomi", url:"parts-of-speech.html"},
        {title:"Government Studies", keywords:"government democracy constitution politics citizenship political science gwamnati siyasa tsarin mulki", url:"subjects/government.html"},
        {title:"Hausa Language", keywords:"hausa language harshen hausa nahawu adabi sautuka rubutu karatu", url:"subjects/hausa.html"},
        {title:"Mathematics", keywords:"maths mathematics lissafi numbers algebra geometry statistics probability fractions", url:"subjects/mathematics.html"},
        {title:"Biology", keywords:"biology halittu plants animals cells genetics ecology nutrition ilimin halittu", url:"subjects/biology.html"},
        {title:"Chemistry", keywords:"chemistry atoms elements compounds acids bases reactions sinadarai", url:"subjects/chemistry.html"},
        {title:"Physics", keywords:"physics motion force energy heat waves light electricity makamashi", url:"subjects/physics.html"},
        {title:"Economics", keywords:"economics scarcity demand supply market money banking inflation tattalin arziki", url:"subjects/economics.html"},
        {title:"Geography", keywords:"geography maps climate weather population environment landforms kasa yanayi taswira", url:"subjects/geography.html"},
        {title:"Computer Science", keywords:"computer science hardware software programming algorithms internet cybersecurity kwamfuta", url:"subjects/computer-science.html"},
        {title:"Accounting", keywords:"accounting ledger debit credit assets liabilities financial statements lissafin kudi", url:"subjects/accounting.html"},
        {title:"Civic Education", keywords:"civic education citizenship rights responsibilities democracy peace hakkin dan kasa", url:"subjects/civic-education.html"},
        {title:"Literature", keywords:"literature prose poetry drama stories african world literary analysis adabi wakoki labarai", url:"subjects/literature.html"}
    ];

    search.addEventListener("input", function () {
        const word = search.value.toLowerCase().trim();
        const old = document.getElementById("searchResults");
        if (old) old.remove();
        if (!word) return;

        const results = lessons.filter(function (item) {
            const searchable = (item.title + " " + item.keywords).toLowerCase();
            return searchable.includes(word);
        });

        const box = document.createElement("div");
        box.id = "searchResults";
        box.style.background = "#ffffff";
        box.style.padding = "15px";
        box.style.margin = "10px 0";
        box.style.borderRadius = "8px";
        box.style.boxShadow = "0 2px 8px rgba(0,0,0,0.12)";

        if (results.length > 0) {
            const heading = document.createElement("strong");
            heading.textContent = "Search Results / Sakamakon Bincike";
            box.appendChild(heading);

            results.forEach(function (item) {
                const link = document.createElement("a");
                link.href = item.url;
                link.textContent = item.title;
                link.style.display = "block";
                link.style.padding = "10px";
                link.style.color = "#123b75";
                link.style.fontWeight = "bold";
                box.appendChild(link);
            });
        } else {
            box.textContent = "Ba a sami wannan darasi ba. Try another word / Gwada wata kalma.";
        }

        search.insertAdjacentElement("afterend", box);
    });
});
