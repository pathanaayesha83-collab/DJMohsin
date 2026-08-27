// ========================================
// DJ MOHSIN HOME PAGE
// ========================================


// Load latest mixes from Spring Boot
// Spring Boot gets the data from MongoDB

async function loadLatestMixes() {

    const container = document.getElementById("mixContainer");

    try {

        const response = await fetch("/api/mixes");

        if (!response.ok) {

            throw new Error("Unable to load mixes");

        }

        const mixes = await response.json();


        // If MongoDB has no mixes

        if (mixes.length === 0) {

            container.innerHTML = `

                <div class="col-12">

                    <div class="loading">

                        <i class="fa-solid fa-music"></i>

                        No mixes available yet.

                    </div>

                </div>

            `;

            return;

        }


        // Show latest 3 mixes

        const latestMixes = mixes
            .slice(-3)
            .reverse();


        container.innerHTML = "";


        latestMixes.forEach(mix => {

            const image = mix.coverImage
                ? mix.coverImage
                : "https://placehold.co/800x500/180b25/ffffff?text=DJ+MOHSIN";


            const audio = mix.audioUrl
                ? `

                    <audio controls>

                        <source
                            src="${mix.audioUrl}"
                            type="audio/mpeg">

                        Your browser does not support audio.

                    </audio>

                `
                : `

                    <p>
                        <i class="fa-solid fa-circle-info"></i>
                        Audio not available
                    </p>

                `;


            const card = `

                <div class="col-md-6 col-lg-4">

                    <div class="mix-card">


                        <!-- Cover Image -->

                        <div class="mix-image">

                            <img
                                src="${image}"
                                alt="${mix.title || 'DJ Mix'}">


                            <!-- Play Button -->

                            <div class="mix-play">

                                <button
                                    onclick="playAudio('${mix.audioUrl || ''}')">

                                    <i class="fa-solid fa-play"></i>

                                </button>

                            </div>

                        </div>


                        <!-- Mix Information -->

                        <div class="mix-content">

                            <h3>
                                ${mix.title || "DJ Mohsin Mix"}
                            </h3>


                            <p>

                                <i class="fa-solid fa-music"></i>

                                ${mix.genre || "DJ Mix"}

                            </p>


                            <p>

                                <i class="fa-regular fa-clock"></i>

                                ${mix.duration || "--:--"}

                            </p>


                            ${audio}


                        </div>

                    </div>

                </div>

            `;


            container.innerHTML += card;

        });


    } catch (error) {

        console.error(error);


        container.innerHTML = `

            <div class="col-12">

                <div class="loading">

                    <i class="fa-solid fa-triangle-exclamation"></i>

                    Unable to connect to the server.

                </div>

            </div>

        `;

    }

}


// ========================================
// PLAY MUSIC
// ========================================

function playAudio(audioUrl) {

    if (!audioUrl) {

        alert("Audio is not available for this mix.");

        return;

    }


    const audio = new Audio(audioUrl);

    audio.play();

}


// ========================================
// START
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    loadLatestMixes();

});