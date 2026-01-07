import {MDMenu} from 'react-icons'

const sidebar = () => {
  return (
    <sidebar className="flex flex-col">
        <div className="flex items-center">
            <img src="./assets/bg-2.jpg" alt="profile" className='w-10 h-10 rounded-md'/>
            <div className="flex flex-col">
                <h1>Halal Lab</h1>
                <span>Workspace switcher</span>
            </div>
            <div className="flex flex-col">
                <MDMenu />
            </div>
        </div>
    </sidebar>
  )
}

export default sidebar