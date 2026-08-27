let galleryData = [];

async function loadGallery() {

    const container =
        document.getElementById("galleryContainer");

    try {

        const response = await fetch("/api/gallery");

        if (!response.ok) {
            throw new Error("API Error");
        }

        galleryData = await response.json();

        displayGallery("all");

    } catch (error) {

        console.error(error);

        container.innerHTML = `
            <div class="col-12 text-center">
                Gallery could not be loaded.
            </div>
        `;
    }
}


function displayGallery(category) {

    const container =
        document.getElementById("galleryContainer");

    container.innerHTML = "";

    const filtered =
        category === "all"
            ? galleryData
            : galleryData.filter(item =>
                item.category === category
            );


    filtered.forEach(item => {

        container.innerHTML += `

            <div class="col-md-6 col-lg-4">

                <div class="gallery-item">

                    <img
                        src="${item.imageUrl}"
                        alt="${item.title || 'DJ Mohsin Gallery'}">

                    <div class="gallery-caption">

                        <strong>
                            ${item.title || "DJ Mohsin"}
                        </strong>

                    </div>

                </div>

            </div>

        `;
    });
}


document.querySelectorAll(".filter-btn")
.forEach(button => {

    button.addEventListener("click", function () {

        document
            .querySelectorAll(".filter-btn")
            .forEach(btn =>
                btn.classList.remove("active")
            );

        this.classList.add("active");

        displayGallery(this.dataset.filter);

    });

});


document.addEventListener("DOMContentLoaded", loadGallery);