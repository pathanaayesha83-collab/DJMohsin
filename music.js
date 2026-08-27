async function loadMixes() {

    const container = document.getElementById("mixContainer");

    try {

        const response = await fetch("/api/mixes");

        if (!response.ok) {
            throw new Error("API Error");
        }

        const mixes = await response.json();

        container.innerHTML = "";

        if (mixes.length === 0) {

            container.innerHTML = `
                <div class="col-12 text-center loading">
                    No mixes available.
                </div>
            `;

            return;
        }

        mixes.forEach(mix => {

            const card = `
                <div class="col-md-6 col-lg-4">

                    <div class="mix-card">

                        <img
                            src="${mix.coverImage || 'https://placehold.co/800x500/180b25/ffffff?text=DJ+MOHSIN'}"
                            class="mix-cover"
                            alt="DJ Mix">

                        <div class="mix-content">

                            <h3>${mix.title || "DJ Mohsin Mix"}</h3>

                            <p>
                                <i class="fa-solid fa-music"></i>
                                ${mix.genre || "DJ Mix"}
                            </p>

                            <audio controls>
                                <source
                                    src="${mix.audioUrl || ''}"
                                    type="audio/mpeg">
                            </audio>

                            <div class="mix-buttons">

                                <a
                                    href="${mix.audioUrl || '#'}"
                                    target="_blank"
                                    class="listen-btn">
                                    <i class="fa-solid fa-play"></i>
                                    Listen
                                </a>

                                <a
                                    href="${mix.audioUrl || '#'}"
                                    download
                                    class="download-btn">
                                    <i class="fa-solid fa-download"></i>
                                    Download
                                </a>

                            </div>

                        </div>

                    </div>

                </div>
            `;

            container.innerHTML += card;
        });

    } catch (error) {

        console.error(error);

        container.innerHTML = `
            <div class="col-12 text-center loading">
                Unable to connect to server.
            </div>
        `;
    }
}

document.addEventListener("DOMContentLoaded", loadMixes);