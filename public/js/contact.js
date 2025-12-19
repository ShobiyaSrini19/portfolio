console.log("✅ contact.js loaded");

document.getElementById("contact-form").addEventListener("submit", async (e) => {
  e.preventDefault(); // 🔥 MOST IMPORTANT LINE

  const fullName = document.getElementById("fullName").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  const res = await fetch("/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      fullName,
      email,
      phone,
      subject,
      message
    })
  });

  const data = await res.json();
  console.log("JWT Token:", data.token);

  alert("Message sent successfully!");
});
