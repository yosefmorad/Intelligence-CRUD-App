console.log("connect");

const agentNam = document.getElementById("agentName");

agentNam.style.background = "red";

const butt = document.getElementById("butt");

const dataform = document.getElementById("formEgent");

const formm = document.getElementById("formEgent");

// butt.addEventListener("submit" ,async (event)=>{
//     event.preventDefault()
//     const data = new FormData(formm)
// console.log(data);
//     console.log(data.get("agentName"));

//    const d =  await fetch ("http://localhost:3000/post" ,{method:"post" ,
//     body: JSON.stringify(data.get("agentName"))})

// })

const form = document.getElementById("formEgent");

form.addEventListener("submit", async (event) => {
  console.log(event);
  event.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  console.log(data);
  await fetch("http://localhost:3000/post", {
    method: "post",
    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({data}),
  });
});
