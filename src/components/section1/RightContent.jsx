import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div
      id="right"
      className="overflow-y-hidden overflow-x-auto rounded-4xl h-full w-2/3"
    >
      <div className="flex gap-10 flex-nowrap h-full p-6 animate-scroll">
        {props.users.map((elem, idx)=>{
          return (
            <RightCard
              key={idx}
              color={elem.color}
              id={idx % props.users.length}
              img={elem.img}
              tag={elem.tag}
            />
          );
        })}
      </div>
    </div>
  );
};

export default RightContent;