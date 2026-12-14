// GEMU BAYA HANA ILIMI

document.addEventListener("DOMContentLoaded", function () {

    console.log("Gemu Baya Hana Ilimi ya fara aiki!");

    // Binciken darussa
    const search = document.getElementById("lessonSearch");

    if (search) {
        search.addEventListener("input", function () {
            const word = search.value.toLowerCase();
            const lessons = document.querySelectorAll("section");

            lessons.forEach(function (lesson) {
                const content = lesson.textContent.toLowerCase();

                lesson.style.display =
                    content.includes(word) ? "block" : "none";
            });
        });
    }

});
