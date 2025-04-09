import React from 'react';

const Footer = () => {
    return (
        <div>
            <div className='text-center py-3 space-y-3'>
            <a className="btn btn-ghost text-xl"><h2><span className='text-[#003EA4]'>Auction</span><span className='text-[#FFD337]'>Gallery</span></h2></a>

            <ul className="font-sora text-2xl flex gap-5 justify-center">
                <li><a>Bid.</a></li>
                <li><a>Win.</a></li>
                <li><a>Own.</a></li>
            </ul>

            <ul className="font-poppins text-xl flex gap-5 justify-center">
                <li><a>Home</a></li>
                <li><a>Actions</a></li>
                <li><a>Categories</a></li>
                <li><a>How to works</a></li>
            </ul>
            <p className='font-sora text-lg'>© 2025 AuctionHub. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Footer;