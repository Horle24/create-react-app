function ImageContent({productData}) {
    if (!productData) return null;
    return (
        <div className="product-img">
            <img src={productData.imageUrl} alt={productData.name} />

        </div>
    )
}
export default ImageContent;