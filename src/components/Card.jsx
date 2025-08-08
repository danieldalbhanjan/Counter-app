import React from 'react'

function Card({username="daniel"}) {
  return (
    <>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQFIn0VMiJeaf0Rcjaj0rj_obWjZdNmvS6Gg&s" alt="" />
      <h1 className='text-2xl bg-amber-500 rounded'> my Card</h1>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
        Quo dolorem ratione nobis nesciunt dolores at quidem, 
        dicta temporibus nemo possimus rerum perferendis eos rem 
        odio aut facilis assumenda amet expedita cupiditate optio,
         excepturi hic eum accusamus. Perferendis, veritatis dicta 
         quaerat nemo qui optio, obcaecati labore atque distinctio 
         exercitationem quasi quae.</p>
 <h2> username={username}</h2>
         
    </>
  )
}

export default Card
