let api = "https://dog.ceo/api/breeds/image/random";

let btn = document.querySelector(".btn");

async function getUrl() {
  try {
    let response = await axios.get(api);
    return response.data.message;
  } catch (error) {
    console.error("Error fetching dog image:", error);
  }
}

btn.addEventListener("click", async () => {
    let url = await getUrl();
    document.querySelector(".dog-image").src = url;
});