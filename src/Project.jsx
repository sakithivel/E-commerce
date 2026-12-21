import React from 'react'
import {FiSearch, FiShoppingBag, FiUser, FiHeart} from 'react-icons/fi'
import {Link} from 'react-router'

const Project =()=>{

    return(
        <>
            <div className='scroll-container'>
                <marquee>Free shipping. Easy Exchange Available.           200/- Advance Required For Confirmation</marquee>
            </div>
            <div className='header-container'>
                <div className='logo'>
                    <img height= '76px' src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"/>
                </div>
                <div>
                    <div className='menu'>
                        <Link to='/'>home</Link>
                        <Link to='/shop'>shop</Link>
                        <Link to='/category'>category</Link>
                        <Link to='/AddProduct'>AddProduct</Link>
                        <Link to='/Login'>Login</Link>


                    </div>
                </div>
                <div className='icons'>
                    <FiSearch/>
                    <FiUser/>                    
                    <FiHeart/>
                    <FiShoppingBag/>
                    <Link to='/AddProduct'>+</Link>
                </div>
            </div> 
        </>
    )
}

export default Project;