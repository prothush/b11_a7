import React from 'react';

const Main = () => {
    return (
        <div className='py-20 bg-[#ECEFF6]'>

            <div className='flex justify-center gap-5'>
                <div>
                    <h2 className='text-[#0E2954] text-4xl font-[500]'>Active Auctions</h2>
                    <p className='text-xl'>Discover and bid on extraordinary items</p>
                    <div className="overflow-x-auto">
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
                <div className='bg-white p-5 rounded-2xl'>
                    <h2 className='text-[#0E2954] font-[500] text-4xl'>Favorite Store</h2>
                </div>
            </div>
        </div>
    );
};

export default Main;