
const WHATSAPP = "918827294358";

function chooseService(value) {

    document.getElementById("service").value = value;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}

function bookNow() {

    const name = document.getElementById("customer").value.trim();

    const service = document.getElementById("service").value;

    if (!name) {
        alert("कृपया अपना नाम लिखें।");
        return;
    }

    if (!service) {
        alert("कृपया अपनी सेवा चुनें।");
        return;
    }

    if (!/^\d{10,15}$/.test(WHATSAPP)) {
        alert("दुकान का सही WhatsApp नंबर अभी कोड में डालें।");
        return;
    }

    const message = `नमस्ते धर्मेन्द्र इलेक्ट्रिकल्स जी!
मेरा नाम: ${name}
मुझे यह सेवा चाहिए: ${service}
कृपया मेरी बुकिंग स्वीकार करें।`;

    window.open(
        `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
        "_blank"
    );

}
