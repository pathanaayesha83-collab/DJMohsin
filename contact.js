document
    .getElementById("contactForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const formMessage =
            document.getElementById("formMessage");

        const data = {

            name:
                document.getElementById("name").value,

            email:
                document.getElementById("email").value,

            phone:
                document.getElementById("phone").value,

            message:
                document.getElementById("message").value
        };


        try {

            const response = await fetch(
                "/api/messages",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify(data)
                }
            );


            if (!response.ok) {

                throw new Error("Message not saved");

            }


            formMessage.innerHTML =
                "Message sent successfully!";

            formMessage.className = "success";


            document
                .getElementById("contactForm")
                .reset();


        } catch (error) {

            console.error(error);

            formMessage.innerHTML =
                "Unable to send message. Please try again.";

            formMessage.className = "error";
        }

    });