const offers = document.querySelector('.offers-items');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;
function slide(to) {
const total = offers.children.length;
index = (index + to + total) % total;
offers.style.transform = `translateX(-${index * 100}%)`;
}
next.onclick = () => slide(1);
prev.onclick = () => slide(-1);

setInterval(() => slide(1), 5000);






let menu= [
    {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"images (6).jpeg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },


     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"images (4).jpeg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },



     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"images (1).jpeg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },


     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"images (2).jpeg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },




     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"images (3).jpeg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },



     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"images (5).jpeg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },



     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"images (7).jpeg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },


     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"WhatsApp Image 2025-10-25 at 09.32.00_21c1e88d.jpg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },



     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"WhatsApp Image 2025-10-25 at 09.32.00_ea6d6459.jpg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },



     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"WhatsApp Image 2025-10-25 at 09.32.00_eddc424e.jpg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },



     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"WhatsApp Image 2025-11-01 at 16.33.38_4d1b0035.jpg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },




     {
       name:"LASAL CHEESE",
        price:"$18.00",
        imge:"WhatsApp Image 2025-11-01 at 16.33.38_1c8968fa.jpg",
        discription:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nemo ipsam, quas odit consequuntur, eaque.",
    },
    
]


for(i in menu){
    document.getElementById("box").innerHTML+=
    `<div class="food-items">
            <img src="${menu[i].imge}" alt="">
             <div class="content">
                <div class="food-title">
                    <h2>${menu[i].name}</h2>
                    <h2>${menu[i].price}</h2>   

                </div>
                <p>${ menu[i].discription}</p>
             
            </div>

        </div>
`
}



document.getElementById("myForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name.length < 3 || name.length > 15) {
        document.getElementById("nameError").innerText =
            "Name must be 3-15 characters";
    } else {
        document.getElementById("nameError").innerText = "";
    }

    if (email === "") {
        document.getElementById("emailError").innerText =
            "Please enter your email";
    } else {
        document.getElementById("emailError").innerText = "";
    }
});




