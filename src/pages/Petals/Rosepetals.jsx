
import PetalGrid from "../../components/PetalGrid";
const products = [
  { id: 1, name: "Pink Lotus Mala", price: 4000, image:"https://i.pinimg.com/736x/04/98/60/04986089bde71fd9ba0434c0f9d31d73.jpg"  },
  { id: 2, name: "Sacred Lotus Decor", price: 4000, image: "https://i.pinimg.com/736x/e1/de/d6/e1ded6f46896881dfe4ab10efcb91a32.jpg" },
  { id: 3, name: "Fresh Lotus Petals", price: 4000, image: "https://i.pinimg.com/736x/c5/22/87/c52287dd20e517c7a8aaec9489f86f7d.jpg" },
  { id: 4, name: "Fresh Lotus Petals", price: 4000, image: "https://i.pinimg.com/736x/14/42/8c/14428c75b6436f1943ecd5aec96f9c1d.jpg" },
  { id: 5, name: "Fresh Lotus Petals", price: 4000, image: "https://i.pinimg.com/1200x/45/74/70/4574702477c1a1a77997597ad2e8f079.jpg" },
  { id: 6, name: "Fresh Lotus Petals", price: 4000, image: "https://i.pinimg.com/736x/8f/54/4d/8f544dcfbc31494fe919b25937cabcc4.jpg" },
  { id: 7, name: "Fresh Lotus Petals", price: 4000, image: "https://i.pinimg.com/736x/54/fc/a7/54fca76c48c8a6daa33bdd4ed75e5aea.jpg" },
  { id: 8, name: "Fresh Lotus Petals", price: 4000, image: "https://i.pinimg.com/originals/65/d5/9b/65d59b4da672b500e99c36377b82cb8e.jpg" },
  { id: 9, name: "Fresh Lotus Petals", price: 4000, image: "https://i.pinimg.com/736x/68/50/4f/68504f1a8c68950c076a2fe739fc49d8.jpg" },
  { id: 10, name: "Fresh Lotus Petals", price: 4000, image: "https://i.pinimg.com/1200x/b2/a1/38/b2a13882cee4ea20c8f461ac5597a80c.jpg" },
];


export default function RosePetal() {
  return <PetalGrid title="Rose Petal Collection" products={products} />;
}