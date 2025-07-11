import imagecard from '../asset/image/image.png'
const Card = () => {
        return(
            <div className="card w-[243px] bg-white shadow-lg rounded-lg overflow-hidden">
                <div className="card-content">
                    <img src={imagecard} className=" h-auto rounded-t-lg" />
                    <span className="card-title text-lg">Card Title</span>
                    <p>Card Content</p>
                    <p>Card Content</p>
                    <p>Card Content</p>
                    <p>Card Content</p>
                </div>

            </div>
        )
}
export default Card