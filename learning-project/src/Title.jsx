import './Title.css'

function Title({title,price,feature1,feature2}){
    return <>
    <p className="product-title">title is <u>{title}</u></p> 
    <p>{feature1}</p>
    <p>{feature2.b}</p>
    <button>price is {price}!</button>   
    </>
}
export default Title;