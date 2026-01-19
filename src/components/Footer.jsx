import React from 'react'
import PageLinks from './PageLinks'
import { socialLinks } from '../data'
import SocialLink from './SocialLink'

const Footer = () => {
  return (
    <div className='section footer'>
        <PageLinks  parentClass= "footer-links" itemClass="footer-link"/>
        <ul className="footer-icons">
            {socialLinks.map((link)=>{
                return <SocialLink  key={link.id} {...link} itemClass="footer-icon"/>
            })}
        </ul>
        <p className="copyright">
            Copyright &copy;  Udemig travel tours company. <span id='date'>{new Date().getFullYear()}</span>  all rights reserved.
        </p>
    </div>
  )
}

export default Footer