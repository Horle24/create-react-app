import ImageContent from "./image.jsx";
import NameContent from "./name.jsx";
import PriceContent from "./price.jsx";
import DescriptionContent from "./description.jsx";
import App from "../App.jsx";

function ProductContent({productData}) {
    return (
        <div className="product">
            <ImageContent productData={productData} />
            <NameContent productData={productData} />
            
            <DescriptionContent productData={productData} />
            <PriceContent productData={productData} />

        </div>
    )
}
    
export default ProductContent;