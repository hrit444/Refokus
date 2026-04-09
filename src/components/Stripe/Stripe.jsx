import React from 'react'

const Stripe = ({stripeData}) => {
  return (
    <div className='w-[20%] border-y-[1px] border-r-[1px] border-[#52525B] flex justify-between items-center px-[2vw] py-[1.5vw]'>
      <img className='' src={stripeData.url} alt="" />
      <h5>{stripeData.number}</h5>
    </div>
  )
}

export default Stripe
