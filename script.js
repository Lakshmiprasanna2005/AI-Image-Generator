const imageContainer = document.getElementById("imageContainer");

// Display default image on page load
const defaultImage = "./Assets/default_image.svg";
imageContainer.innerHTML = `<img src="${defaultImage}" />`;

document.getElementById("GenerateBtn").addEventListener("click", async function () {
  const token = "YOUR_OPENAI_API_KEY"; // 🔑 Replace with your OpenAI key
  const input = document.getElementById("textInput").value;

  if (!input) return alert("Please enter a prompt!");

  // Show loading text while generating
  imageContainer.innerHTML = "Generating image...";

  try {
    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        prompt: input,
        n: 1,
        size: "512x512"
      })
    });

    const data = await response.json();
    console.log("Full API response:", data);

    if (!data || !data.data || data.data.length === 0) {
      throw new Error("No image returned");
    }

    // Replace default image with generated image
    const generatedImage = data.data[0].url;
    imageContainer.innerHTML = `<img src="${generatedImage}" />`;

  } catch (error) {
    console.error("Error generating image:", error);
    imageContainer.innerHTML = "Error generating image. Check console.";
  }
});


    