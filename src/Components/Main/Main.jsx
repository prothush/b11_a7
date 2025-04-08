import React from 'react';

const Main = () => {
    return (
        <div className='py-20 bg-[#ECEFF6]'>
            <div className='w-9/12 mx-auto'>
                <h2 className='text-[#0E2954] text-4xl font-[500]'>Active Auctions</h2>
                <p className='text-xl'>Discover and bid on extraordinary items</p>

                <div className='flex justify-center gap-5'>
                <div className='w-[60%]'>
                    <div className="overflow-x-auto mt-5">
                        <table className="table bg-white rounded-2xl">
                            {/* head */}
                            <thead>
                            <tr>
                                <th>Items</th>
                                <th>Current Bid</th>
                                <th>Time Left</th>
                                <th>Bid Now</th>
                            </tr>
                            </thead>
                            <tbody>
                            {/* row 1 */}
                            <tr>
                                <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                    <div className="mask mask-squircle h-12 w-12">
                                        <img
                                        src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                        alt="Avatar Tailwind CSS Component" />
                                    </div>
                                    </div>
                                    <div>
                                    <div className="font-bold">Hart Hagerty</div>
                                    <div className="text-sm opacity-50">United States</div>
                                    </div>
                                </div>
                                </td>
                                <td>
                                Zemlak, Daniel and Leannon
                                <br />
                                <span className="badge badge-ghost badge-sm">Desktop Support Technician</span>
                                </td>
                                <td>Purple</td>
                                <th>
                                <button className="btn btn-ghost btn-xs">details</button>
                                </th>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className='bg-white p-5 rounded-2xl w-[40%]'>
                    <div className='border-b border-[#DCE5F3] text-center mb-5'>
                        <h2 className='text-[#0E2954] font-[500] text-4xl'>Favorite Store</h2>
                    </div>
                    <div className='border-b border-[#DCE5F3] text-center mb-5'>
                        <h2 className='text-2xl text-center mb-3'>No favorites yet</h2>
                        <p className='text-lg opacity-70'>Click the heart icon on any item to add it to your favorites</p>
                    </div>
                    <div className='flex gap-5 text-2xl'>
                        <div>
                            <h3>Total bids Amount</h3>
                        </div>
                        <div>
                            <h3>$000000</h3>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            
            
        </div>
    );
};

export default Main;