
function generateVideo() {
  const prompt = document.getElementById("prompt").value.trim();
  const status = document.getElementById("status");

  if (!prompt) {
    status.textContent = "Please enter a video description!";
    return;
  }

  status.textContent =
    "Your request is ready. AI video generation will be connected soon.";
}

const imageInput = document.getElementById("image");

if (imageInput) {
  imageInput.addEventListener("change", function () {
    const file = this.files[0];

    if (file && !file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      this.value = "";
      return;
    }

    if (file) {
      document.getElementById("status").textContent =
        "Image selected: " + file.name;
    }
  });
}

console.log("RR AI WORLD loaded successfully!");
