import './../styles/contact.css'
import ContactForm from './ContactForm'

export default function ContactMe(){
    return <div className='contact-wrapper' id='contact'>
        <h1>Contact Me</h1>
        <div className='contact-form-wrapper'>
            <ContactForm/>
            <ContactDetails/>
        </div>
    </div>
}

export function ContactDetails(){
    return <div className='contactMe-wrapper'>
        <div>
            <span>Email: </span><span>goutham.ckmo@gmail.com</span>
        </div>
       
        <div className='contact-item'>
            <div className="contact-item-svg" onClick={()=>{window.open("https://www.linkedin.com/in/goutham-k-41a1a7140/","_blank")}}>
                <img src="./icons/linkedIn.svg" alt='link for LinkIn profile ' />
            </div> 
            <div className="contact-item-svg" onClick={()=>{window.open("https://github.com/gouthamk29/","_blank")}}>
                <img src="./icons/github.svg" alt='Link for github profile'/>
            </div> 
        </div>
    </div>
}