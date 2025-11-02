export default function Card1(props){
    return(
        <div className="w-[385px] h-[582px]  rounded-small flex flex-col items-center justify-center rounded-2xl border-1">
            <div className="w-[353px] h-[256px] bg-amber-700 rounded-lg bg-[url(../public/music.jpg)] bg-no-repeat bg-cover"></div>
            <div className="w-[353px] h-[270px]  rounded-lg mt-5">
                <div className="w-[353px] h-[30px]  text-3xl font-medium tracking-wide fonrt-inter flex items-center" >{props.topic}</div>

                <div className="w-[353px] h-[36px]  flex flex-row items-center justify-start mt-6">
                    <div className="w-[24px] h-[24px] bg-amber-300"></div>
                    <p className="w-[222px] h-[36px]  size-6 flex items-center text-xl ml-4">{props.date}</p>
                </div>

                <div className="w-[353px] h-[36px]  flex flex-row items-center justify-start mt-2">
                    <div className="w-[24px] h-[24px] bg-amber-300"></div>
                    <p className="w-[222px] h-[36px] size-6 flex items-center text-xl ml-4">{props.time}</p>
                </div>

                <div className="w-[353px] h-[36px]  flex flex-row items-center justify-start mt-2">
                    <div className="w-[24px] h-[24px] bg-amber-300"></div>
                    <p className="w-[222px] h-[36px]  size-6 flex items-center text-xl ml-4">{props.venue}</p>
                </div>

                <button className="w-[353px] h-[60px]  bg-[#FFC107] rounded-lg text-2xl mt-6 font-medium">View Details</button>
            </div>
        </div>
    )
}