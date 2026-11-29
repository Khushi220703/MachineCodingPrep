import { useState } from "react"
import TabContent from "./tabContent";

const Tabs = () => {

    const [activetab,setActiveTab] = useState<Number>(1);

    const changeTab = (tabNumber:Number):void => {


        setActiveTab(prev => tabNumber);

    }

    
  return (
    <div>

        <div className="tabs p-5 m-5 text-lg" id="tabs">
            <button className="tab profile-tab p-3 m-3 border-gray-500 bg-blue-500 text-white hover:bg-blue-600 aria-selected:bg-blue-900" aria-selected={activetab === 1} id="tab" onClick={()=>changeTab(1)}>Profile</button>
            <button className="tab settings-tab p-3 m-3 border-gray-500 bg-blue-500 text-white hover:bg-blue-600 aria-selected:bg-blue-900" aria-selected={activetab === 2} id="tab" onClick={()=>changeTab(2)}>Settings</button>
            <button className="tab notifications-tab p-3 m-3 border-gray-500 bg-blue-500 text-white hover:bg-blue-600 aria-selected:bg-blue-900" aria-selected={activetab === 3} id="tab" onClick={()=>changeTab(3)}>Notifications</button>
        </div>

        <TabContent activetab={activetab} />
    </div>
  )
}

export default Tabs