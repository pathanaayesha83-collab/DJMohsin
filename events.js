async function loadEvents() {

    const container = document.getElementById("eventContainer");

    try {

        const response = await fetch("/api/events");

        if (!response.ok) {
            throw new Error("API Error");
        }

        const events = await response.json();

        container.innerHTML = "";

        if (events.length === 0) {

            container.innerHTML = `
                <div class="col-12 text-center loading">
                    No upcoming events.
                </div>
            `;

            return;
        }

        events.forEach(event => {

            container.innerHTML += `

                <div class="col-md-6 col-lg-4">

                    <div class="event-card">

                        <div class="event-date">
                            <i class="fa-regular fa-calendar"></i>
                            ${event.date || "Date TBA"}
                        </div>

                        <h2>
                            ${event.name || "DJ Mohsin Event"}
                        </h2>

                        <div class="event-info">

                            <p>
                                <i class="fa-solid fa-location-dot"></i>
                                ${event.venue || "Venue TBA"}
                            </p>

                        </div>

                        <p>
                            ${event.description || "Live DJ performance."}
                        </p>

                        <a
                            href="contact.html"
                            class="book-btn">

                            <i class="fa-solid fa-ticket"></i>
                            Book / Contact

                        </a>

                    </div>

                </div>

            `;
        });

    } catch (error) {

        console.error(error);

        container.innerHTML = `
            <div class="col-12 text-center loading">
                Unable to load events.
            </div>
        `;
    }
}

document.addEventListener("DOMContentLoaded", loadEvents);