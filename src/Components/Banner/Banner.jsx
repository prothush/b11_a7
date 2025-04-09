import React from 'react';

const Banner = () => {
    return (
        <div>
            <div className='bg-[url(/images/Banner-min.jpg)] h-screen bg-no-repeat bg-cover bg-left-bottom'>
                <div className='flex items-center h-[100%]'>
                    <div className='w-[60%] p-20 space-y-4'>
                        <h1 className='font-[600] text-white text-5xl'>Bid on Unique Items from Around the World</h1>
                        <p className='font-[300] text-2xl text-white opacity-80 my-5'>Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions</p>
                        <button className='text-xl bg-[#fff] p-3 rounded-2xl cursor-pointer'>Explore Auctions</button>
                    </div>
                </div>
            </div>  
        </div>
    );
};

export default Banner;