import { useRef, useState, type FormEvent } from 'react';
import './../styles/Contactform.css'
export default function ContactForm() {
  const [result, setResult] = useState("");
  const submitStatusRef = useRef<HTMLElement>(null);
  
  const onSubmit = async (event:FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "91cb0e93-b0f7-4e8a-aebb-e031a4293d16");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      submitStatusRef.current?.classList.add("visible")
      setResult("Form Submitted Successfully");
      event.currentTarget.reset();
    } else {
      setResult("Error");
    }
  };

  return (
    <form onSubmit={onSubmit} className='contact-form'>
        <div className='form-items'>
            <label className='form-item-label'>Name</label>
            <input type="text" name="name" required/>
        </div>
        <div className='form-items'>
            <label className='form-item-label'>Email</label>    
            <input type="email" name="email" required/>
        </div>
        <div className='form-items'>
            <label className='form-item-label'>Message</label>
            <textarea name="message" required></textarea>
        </div>
      <div className='contact-form-control'>       
        <span ref={submitStatusRef} className='contact-form-status'>{result}</span>
        <button className='contact-form-btn' type="submit">Submit Form</button>
      </div>  
    </form>
  );
}