import ProductContent from "./components/product";
import ImageContent from "./components/image";
import NameContent from "./components/name";
import PriceContent from "./components/price";
import DescriptionContent from "./components/description";
import './App.css'; 

function App() {
  const array_of_product = [
    {
      id: 1,
      name: "Sweater-pullover",
      price: 39.99,
      description: "A cozy sweater-pullover made from high-quality materials, perfect for chilly days.",
      imageUrl: "https://images.unsplash.com/photo-1631541911232-72bc7448820a?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      name: "Classic White T-Shirt",
      price: 19.99,
      description: "A timeless classic white t-shirt made from soft cotton for everyday comfort.",
      imageUrl: "https://images.unsplash.com/photo-1722310752951-4d459d28c678?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      name: "Denim Jeans",
      price: 49.99,
      description: "Stylish denim jeans with a comfortable fit, perfect for casual outings.",
      imageUrl: "https://images.unsplash.com/photo-1713880453423-f9b1cd8e1749?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fERlbmltJTIwSmVhbnN8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 4,
      name: "Leather Jacket",
      price: 89.99,
      description: "A sleek leather jacket that adds an edgy touch to any outfit.",
      imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 5,
      name: "Summer Dress",
      price: 59.99,
      description: "A light and breezy summer dress perfect for warm weather and outdoor events.",
      imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=873&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 6,
      name: "Running Shoes",
      price: 79.99,
      description: "Comfortable and durable running shoes designed for optimal performance.",
      imageUrl: "https://images.unsplash.com/photo-1562183241-b937e95585b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cnVubmluZyUyMHNob2VzfGVufDB8fDB8fHww",
    },
    {
      id: 7,
      name: "Wool Scarf",
      price: 24.99,
      description: "A warm wool scarf to keep you cozy during the colder months.",
      imageUrl: "https://images.unsplash.com/photo-1609803384069-19f3e5a70e75?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fFdvb2wlMjBTY2FyZnxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 8,
      name: "Baseball Cap",
      price: 14.99,
      description: "A stylish baseball cap to shield you from the sun while adding a sporty touch to your look.",
      imageUrl: "https://plus.unsplash.com/premium_photo-1680859126205-1c593bb4f9e8?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    },
    {
      id: 9,
      name: "Formal Blazer",
      price: 99.99,
      description: "A sharp formal blazer perfect for business meetings and special occasions.",
      imageUrl: "https://plus.unsplash.com/premium_photo-1661308219954-a8035fbeb546?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fEZvcm1hbCUyMEJsYXplcnxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 10,
      name: "Casual Shorts",
      price: 29.99,
      description: "Comfortable casual shorts ideal for summer outings and leisure activities.",
      imageUrl: "https://plus.unsplash.com/premium_photo-1689575249309-79f1308d6180?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q2FzdWFsJTIwU2hvcnRzfGVufDB8fDB8fHww",
    },
    {
      id: 11,
      name: "Hooded Sweatshirt",
      price: 44.99,
      description: "A cozy hooded sweatshirt perfect for layering and staying warm.",
      imageUrl: "https://images.unsplash.com/photo-1627137727320-4a7c6782102a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fEhvb2RlZCUyMFN3ZWF0c2hpcnR8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 12,
      name: "Ankle Boots",
      price: 69.99,
      description: "Stylish ankle boots that combine fashion and comfort for everyday wear.",
      imageUrl: "https://plus.unsplash.com/premium_photo-1673367751797-18c2790757a1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QW5rbGUlMjBCb290c3xlbnwwfHwwfHx8MA%3D%3D",

    },
    {
      id: 13,
      name: "Graphic Hoodie",
      price: 49.99,
      description: "A trendy graphic hoodie that adds a pop of style to your casual wardrobe.",
      imageUrl: "https://images.unsplash.com/photo-1761316876098-7fc35e304bc7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEdyYXBoaWMlMjBIb29kaWV8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 14,
      name: "Chinos Pants",
      price: 54.99,
      description: "Versatile chinos pants that can be dressed up or down for various occasions.",
      imageUrl: "https://images.unsplash.com/photo-1584865288642-42078afe6942?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2hpbm9zJTIwUGFudHN8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 15,
      name: "Puffer Vest",
      price: 64.99,
      description: "A lightweight puffer vest that provides warmth without the bulk, perfect for layering.",
      imageUrl: "https://plus.unsplash.com/premium_photo-1708274927606-0f186d55a7aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8UHVmZmVyJTIwVmVzdHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 16,
      name: "Flannel Shirt",
      price: 34.99,
      description: "A cozy flannel shirt that adds a rustic touch to your casual outfits.",
      imageUrl: "https://images.unsplash.com/photo-1606724003282-df6ecad297ce?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Rmxhbm5lbCUyMFNoaXJ0fGVufDB8fDB8fHww",
    },
    {
      id: 17,
      name: "Slip-On Sneakers",
      price: 39.99,
      description: "Easy-to-wear slip-on sneakers that offer both style and convenience.",
      imageUrl: "https://media.istockphoto.com/id/2153831620/photo/modern-white-slip-on-shoes-on-blue-and-white-background-for-contemporary-fashion-trends.jpg?s=1024x1024&w=is&k=20&c=zUASCsT06GIhWHPMWZ4rlI0J_oRzTa50ruQtRZ297rU=",
    },
    {
      id: 18,
      name: "Trench Coat",
      price: 119.99,
      description: "A classic trench coat that adds sophistication to your outerwear collection.",
      imageUrl: "https://images.unsplash.com/photo-1633821879282-0c4e91f96232?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VHJlbmNoJTIwQ29hdHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 19,
      name: "Yoga Pants",
      price: 29.99,
      description: "Comfortable yoga pants designed for flexibility and ease of movement during workouts.",
      imageUrl: "https://media.istockphoto.com/id/1438375009/photo/group-of-women-standing-together-in-a-yoga-studio.webp?a=1&b=1&s=612x612&w=0&k=20&c=oHRSlksH_VacslZMWC_KQQEBplDI71xGREGdm4Dejp0=",
    },
    {
      id: 20,
      name: "Denim Jacket",
      price: 79.99,
      description: "A versatile denim jacket that adds a cool, casual vibe to any outfit.",
      imageUrl: "https://media.istockphoto.com/id/2189959028/photo/male-men-denim-jacket-isolated-on-white-nobody-jean-jacket-blue-outwear.webp?a=1&b=1&s=612x612&w=0&k=20&c=krDkOo5auhcl6EmcZ47YkAxKyIdFrnAIhvse0Owp6to=",
    },
  ]

  const product = "Welcome to Our Online Store!";
  const name = "Jazzy";


  return (

    <div className="App">
      <div className="Container">
        <div className="title">
          <h1>Welcome {name}</h1>

          <div className="products">
            {array_of_product.map(function (product) {
              console.log(product);
              return <ProductContent key={product.id} productData={product} />

            })}

            {/* <ImageContent key={product.id} productData={product}/>  */}
            {/* <NameContent /> */}
            {/* <PriceContent /> */}
            {/* <DescriptionContent /> */}
          </div>



        </div>

      </div>

    </div>
  );
}

export default App;