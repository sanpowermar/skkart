import Navbar from "./Navbar";
import ProductCard from "./ProductCard";
import "./App.css";

function App(){
return(
<div>
<Navbar/>
<div className="products">
<ProductCard name="Headphone" price="1499"/>
<ProductCard name="Smart Watch" price="2999"/>
<ProductCard name="Speaker" price="999"/>
</div>
</div>
);
}

export default App;