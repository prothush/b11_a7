import React, { useEffect, useState } from 'react';
import { MdFavorite } from "react-icons/md";
import { ToastContainer, toast } from 'react-toastify';


const Main = ({products}) => {  

   const [bids, setBids]= useState([])
   const [amount, setAmount]= useState(0);

   const notify = () => toast("Item added to your favorite lists");
   const removeNotify = () => toast("Item removed from favorites");


    const bidHandle= (product)=>{
        setBids([...bids, product])
        const totalAmount= amount + product.currentBidPrice;
        setAmount(totalAmount);
        notify();
        
    };

    const isProductBid = (productId) =>{
        return bids.find(bid=>bid.id === productId);    
    }

    const handleRemove= (id, price)=>{
        const remainingBids= bids.filter(bid=> bid.id !== id);
        setBids(remainingBids);
        const totalAmount= amount - price;
        setAmount(totalAmount);
        removeNotify();
               
    }

    return (
        <div className='py-20 bg-[#ECEFF6]'>
            <ToastContainer />
            <div className='w-9/12 mx-auto'>
                <h2 className='text-[#0E2954] text-4xl font-[500] mb-3'>Active Auctions</h2>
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

                            {
                                products.map(product=>
                                <tr>
                                <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                    <div className="mask mask-squircle h-12 w-12">
                                        <img
                                        src={product.image}
                                        alt="Avatar Tailwind CSS Component" />
                                    </div>
                                    </div>
                                    <div>
                                    <div className="font-bold">{product.title}</div>
                                    </div>
                                </div>
                                </td>
                                <td>
                                    {product.currentBidPrice} 
                                </td>
                                <td>{product.timeLeft}</td>
                                <th>
                                <button onClick={()=>bidHandle(product)} className="btn btn-ghost btn-xs" disabled={isProductBid(product.id)}><MdFavorite size={25} color={isProductBid(product.id)? "red" : "gray"}/></button>
                                </th>
                            </tr>
                                )
                            }
                            
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className='bg-white p-5 rounded-2xl w-[40%] max-h-fit'>
                    <div className='border-b border-[#DCE5F3] text-center mb-5 flex justify-center gap-2 items-center py-4'>
                        <MdFavorite size={30} color='red'/>
                        <h2 className='text-[#0E2954] font-[500] text-4xl'>Favorite Store</h2>
                    </div>
                    {
                        bids.map(bid=>
                            <>
                            <div className='flex gap-3 rounded-2xl m-2 border-b border-[#DCE5F3] py-3 justify-between'>
                                <div>
                                    <img className='w-20' src={bid.image} alt="" />
                                </div>
                                <div>
                                    <h2 className='font-bold'>{bid.title}</h2>
                                    <p>${bid.currentBidPrice}</p>
                                    <p>Bids: {bid.bidsCount}</p>
                                </div>
                                <div>
                                    <button onClick={()=>handleRemove(bid.id, bid.currentBidPrice)} className='text-2xl cursor-pointer'>&times;</button>
                                </div>
                            </div>

                            </>
                            
                        )
                    }
                    <div className={`text-center mb-5 border-b border-[#DCE5F3] py-3 ${amount > 0 && "hidden"}`}>
                        <h2 className='text-2xl text-center mb-3 font-[500]'>No favorites yet</h2>
                        <p className='text-lg opacity-70'>Click the heart icon on any item to add it to your favorites</p>
                    </div>

                    <div className='flex justify-between text-2xl'>
                        <div>
                            <h3>Total Bids Amount</h3>
                        </div>
                        <div>
                            <h3 className='font-[600]'>${amount.toFixed(2)}</h3>
                        </div>
                    </div>
                    
                </div>
            </div>
            </div>
        </div>
    );
};

export default Main;