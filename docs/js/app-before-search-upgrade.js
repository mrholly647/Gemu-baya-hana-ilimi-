// GEMU BAYA HANA ILIMI - WEBSITE-WIDE LESSON SEARCH
document.addEventListener("DOMContentLoaded", function () {
    const search = document.getElementById("lessonSearch");
    if (!search) return;

    const lessons = [
        {title:"English Grammar", keywords:"english grammar sentence tenses language", url:"grammar.html"},
        {title:"Parts of Speech", keywords:"noun pronoun verb adjective adverb preposition conjunction interjection", url:"parts-of-speech.html"},
        {title:"Government Studies", keywords:"government democracy constitution politics citizenship political science", url:"subjects/government.html"},
        {title:"Hausa Language", keywords:"hausa language nahawu adabi sautuka rubutu", url:"subjects/hausa.html"},
        {title:"Mathematics", keywords:"maths mathematics numbers algebra geometry statistics probability fractions", url:"subjects/mathematics.html"},
        {title:"Biology", keywords:"biology cells plants animals genetics ecology nutrition", url:"subjects/biology.html"},
        {title:"Chemistry", keywords:"chemistry atoms elements compounds acids bases reactions", url:"subjects/chemistry.html"},
        {title:"Physics", keywords:"physics motion force energy heat waves light electricity", url:"subjects/physics.html"},
        {title:"Economics", keywords:"economics scarcity demand supply market money banking inflation", url:"subjects/economics.html"},
        {title:"Geography", keywords:"geography maps climate weather population environment landforms", url:"subjects/geography.html"},
        {title:"Computer Science", keywords:"computer science hardware software programming algorithms internet cybersecurity", url:"subjects/computer-science.html"},
        {title:"Accounting", keywords:"accounting ledger debit credit assets liabilities financial statements", url:"subjects/accounting.html"},
        {title:"Civic Education", keywords:"civic education citizenship rights responsibilities democracy peace", url:"subjects/civic-education.html"},
        {title:"Literature", keywords:"literature prose poetry drama stories african world literary analysis", url:"subjects/literature.html"}
    ];

    search.addEventListener("input", function () {
        const word = search.value.toLowerCase().trim();
        const old = document.getElementById("searchResults");
        if (old) old.remove();
        if (!word) return;

        const results = lessons.filter(item =>
            (item.title + " " + item.keywords).toLowerCase().includes(word)
        );
        const box = document.createElement("div");
        box.id = "searchResults";
        box.style.background = "white";
        box.style.padding = "15px";
        box.style.margin = "10px";
        box.style.borderRadius = "8px";

        if (results.length) {
            results.forEach(item => {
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
            box.textContent = "Ba a sami wannan darasi ba.";
        }
        search.insertAdjacentElement("afterend", box);
    });
});
