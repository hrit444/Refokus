import Card from "./Card"

const Cards = () => {
  return (
    <div className='w-full satoshi-m mt-[8vw] mb-[5vw]'>
      <div className="max-w-screen-xl mx-auto flex gap-[1vw]">
        <Card width={"w-1/3"} 
         topContent="Up Next: News" heading="Insights and behind the scenes" isBigDiv={false} />
        <Card width={"w-2/3"} 
        hover={true}
        topContent="Get In touch" heading="Let's get to it, together." isBigDiv={true} />
      </div>
    </div>
  )
}

export default Cards
