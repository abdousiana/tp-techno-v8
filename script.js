// Liste des produits
const produits=[
{nom:"Sac Imperial",desc:"Sac en cuir italien inspiré de la nature.",prix:3200,img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3"},
{nom:"Montre Astralis",desc:"Montre suisse inspirée du mouvement des étoiles.",prix:8200,img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314"},
{nom:"Chaussure Monarch",desc:"Chaussures élégantes et confortables.",prix:1400,img:"71Ez2zPrcpL._AC_UY1000_.jpg"},
{nom:"Lunette Royal",desc:"Lunettes de soleil premium.",prix:900,img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083"},
{nom:"Veste Titan",desc:"Veste inspirée des montagnes.",prix:2600,img:"https://images.unsplash.com/photo-1520975916090-3105956dac38"},
{nom:"Bracelet Oris",desc:"Bracelet en or poli.",prix:1800,img:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a"},
{nom:"Collier Luxor",desc:"Collier serti de pierres.",prix:4000,img:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f"},
{nom:"Bague Dynasty",desc:"Bague héritage royale.",prix:3500,img:"https://images.unsplash.com/photo-1603561596112-0a132b757442"},
{nom:"Sac Nuit",desc:"Sac minimaliste élégant.",prix:2200,img:"https://images.unsplash.com/photo-1591561954557-26941169b49e"},
{nom:"Montre Eclipse",desc:"Montre noire futuriste.",prix:7600,img:"https://images.unsplash.com/photo-1509048191080-d2984bad6ae5"},
{nom:"Chaussure Phantom",desc:"Chaussures sport luxe.",prix:1200,img:"7eec0fdd1b859e8c37a07b5e49e524f0_cffae402-caa8-47fd-9860-d44f4a7cc4d2.jpg"},
{nom:"Lunette Stellar",desc:"Design moderne.",prix:850,img:"https://images.unsplash.com/photo-1577803645773-f96470509666"},
{nom:"Veste Sovereign",desc:"Veste couture premium.",prix:2900,img:"https://images.unsplash.com/photo-1593030761757-71fae45fa0e7"},
{nom:"Bracelet Crown",desc:"Bracelet royal.",prix:1500,img:"https://images.unsplash.com/photo-1617038220319-276d3cfab638"},
{nom:"Collier Infinity",desc:"Collier intemporel.",prix:3100,img:"https://images.unsplash.com/photo-1611085583191-a3b181a88401"},
{nom:"Bague Legacy",desc:"Bague héritage.",prix:3300,img:"https://images.unsplash.com/photo-1608042314453-ae338d80c427"},
{nom:"Sac Velvet",desc:"Sac en velours premium.",prix:2100,img:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7"},
{nom:"Montre Atlas",desc:"Montre inspirée du voyage.",prix:6700,img:"https://images.unsplash.com/photo-1547996160-81dfa63595aa"},
{nom:"Chaussure Diamond",desc:"Chaussures finition diamant.",prix:1600,img:"https://images.unsplash.com/photo-1549298916-b41d501d3772"},
{nom:"Lunette Infinity",desc:"Lunettes intemporelles.",prix:1000,img:"https://images.unsplash.com/photo-1574258495973-f010dfbb5371"}
]

// Affichage des produits sur index.html
const container=document.getElementById("products-container")
if(container){
produits.forEach((p,i)=>{
container.innerHTML+=`<a class="card" href="product.html?id=${i}"><img src="${p.img}"><h3>${p.nom}</h3></a>`
})
}

// Ajouter au panier depuis product.html
function addToCart(id){
    let cart = JSON.parse(localStorage.getItem("cart")) || []
    cart.push(produits[id])
    localStorage.setItem("cart", JSON.stringify(cart))
    alert("Produit ajouté au panier")
}