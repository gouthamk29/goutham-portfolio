import './../styles/iconItem.css';

type IconType ={
    linkName:String;
    label:String;
}


export default function Icons({linkName,label}:IconType) {

    const href = `./icons/${linkName}.svg`;

  return (

    <li className='icon-li'>
        <div className="icon-item">
            <img src={href} />
            <span>{label}</span>
        </div>
    </li>
  )
}
