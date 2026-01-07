import {Link} from 'react-router-dom'
function Dashboard() {
  return (
    <div className="flex flex-col py-2 bg-gray-50-50 h-163 w-full">
        <div className="flex justify-around">
            <span className="text-4xl font-semibold">-EcoRider-</span>
            <ul className="flex font-semibold cursor-default">
                <li className="text-2xl px-3">Products</li>
                <li className="text-2xl px-3">About us</li>
                <li className="text-2xl px-3">Blog</li>
                <li className="text-2xl px-3">Technology</li>
            </ul>
            <button className="bg-gray-800 px-3 font-semibold text-white rounded-lg">Book a Ride</button>
        </div>

        <div className="flex justify-center items-center mt-15 flex-col">
            <div>
                <h2 className="text-6xl text-center">The Future of <span className="text-cyan-400">Driving</span> Starts Here.</h2>
                <p className="text-lg text-gray-600 text-center my-3">EcoRide is shaping new era of mobility with full electrical cars designed for performance, comfort and sustanability - built
                <br /> to power Africa's roads into the future. </p>
            </div>

            <div>
                <button className="bg-gray-800 px-4 py-1 rounded-lg text-white mx-2 text-lg">book a Test Drive</button>
                <button className="border border-gray-800 px-4 py-1 rounded-lg mx-2 text-lg">Explore Models</button>
            </div>
        </div>
    </div>
  )
}

export default Dashboard