import bg from '../assets/top-view-perfectly-ordered-fitness-items.jpg'

const CTA = () => {

    return (
        <div 
            className="
                mx-8 
                bg-[url(/home/tim/Desktop/dealflick/frontend/src/assets/top-view-perfectly-ordered-fitness-items.jpg)]
                bg-center
                bg-no-repeat
                bg-cover
                rounded-[10px]
            "
        >
            <div
                style={{
                    color: 'white',
                    padding: '16px',
                    width: '95%',
                    height: '350px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'end',
                    gap: '6px',
                }}
            >
              <h1 className="text-2xl font-semibold">Elevate Your Performance</h1>
              <h3 className="text-xl">Gear up with the latest in sports technology and apparel.Designed for champions, built for you</h3>
              <button className="w-30 p-2 border-white border rounded-lg hover:bg-white hover:text-black duration-300">SHOP NOW</button>   
            </div>
        </div>
    )
}

export default CTA;