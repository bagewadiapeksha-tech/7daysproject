import React from 'react'
import './All.css'

const Middle = () => {
  return (
    <div className="main-parent">
         <div className="content">
            <h1>Find The Best Restaurants <br />
                And Cafes</h1>
        </div>
        <div style={{display:'flex',flexDirection:'row',alignItems:'center',justifyContent:'space-around'}}>
            <h1>Order Food from<br/>
            favourite restaurantr<br/>
            near you.</h1>
            <div className='image'>
            <img style={{height:"300px",width:"300px"}} src="https://th.bing.com/th/id/OIP.mwIRA9hUJvcB6aurVh0gjAHaE8?w=268&h=180&c=7&r=0&o=7&pid=1.7&rm=3"alt=""></img>
        </div>
        </div>
        
    </div>
  )
}

export default Middle