import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white h-12 text-2xl font-semibold w-12 rounded-full flex justify-center items-center'>{props.id+1}</h2>
            <div>
            <p className='text-lg text-shadow-2xs text-white mb-12 leading-relaxed'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum culpa illum soluta, temporibus nesciunt ipsa.</p>
                <div className=' flex justify-between'>
                    <button style={{backgroundColor:props.color}} className=' rounded-full text-white px-6 py-2 font-medium'>{props.tag}</button>
                    <button className=' rounded-full text-white px-3.5 py-2 font-medium'><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent