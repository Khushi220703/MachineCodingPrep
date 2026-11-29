import React, { useState } from "react";

function Modal(){

    const [toggleModalState, setToggleModalState] = useState<boolean>(false);
    const toggleModal = () :void =>{

        setToggleModalState(toggleModalState ? false :true);

    }
    return(
        <>
           {toggleModalState && <div className="modal w-[300px] h-[500px] bg-pink-500 shadow-lg rounded-lg m-30 text-center p-3">
                <p className="text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, facere dignissimos laboriosam doloribus rem deleniti ipsum illum accusamus ab impedit mollitia quasi in consequuntur eius, alias illo omnis sapiente. Et?</p>

                <button className="close border-[1px] border-red-500 bg-red-500 p-4" onClick={()=>toggleModal()}>Close</button>
            </div>}

            {!toggleModalState && <button className="close border-[1px] border-red-500 bg-red-500 p-4" onClick={()=>toggleModal()}>Greet</button>}
        </>
    )
}

export default Modal;