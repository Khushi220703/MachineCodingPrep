
import type { Content } from "./contentInterface"

const TabContent = ({activetab}:{activetab:Number}) => {

    const content: Content[] =[

        {
             id: 1,
           title:"Welcome to your Profile",
        content:"Here you can change your name, address, college name and upload documents!."

        },
        {
             id: 2,
        title:"Default Settings",
        content:"Change your custom settings here."

        },
        {
             id: 3,
        title:"Notifications",
        content:"View notifications when your are awawy."

        }
    ]

    const tab = content.find((c)=> c.id === activetab);
  return (
    <div className="tab-content p-5 m-5 border-gray-500 bg-blue-500 text-white hover:bg-blue-600 aria-selected:bg-blue-900" id="tab-content">
        {

            tab && (

                <>
                  <h1>{tab.title}</h1>
                  <p>{tab.content}</p>
                </>
            )
        }
    </div>
  )
}

export default TabContent