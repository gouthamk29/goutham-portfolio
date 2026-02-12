import './../styles/projects.css';
import Icons from './Icons';

export default function Projects(){
    return <div className='projects-wrapper' id='project'>
        <div>
            <h1>Projects</h1>
        </div>
        <div className='projects-container'>
            <div className='project-item'>
                <div className='project-item-title'>
                    <h2>Discord Clone</h2>
                </div>
                <div className='project-item-main'>
                    <div>
                        <p>Real time chat communication web application using sockets</p>
                        <div className='project-techStack'>
                            <ul>
                                <Icons linkName='next' label='NextJs'/>
                                <Icons linkName='tailwind' label='Tailwind Css'/>
                                <Icons linkName='typescript' label='TypeScript'/>
                                <Icons linkName='react' label='React'/>
                                <Icons linkName='css' label='css'/>
                                <Icons linkName='postgresql' label='PostgreSql'/>
                                <Icons linkName='prismaOrm' label='prisma'/>
                                <Icons linkName='git' label='git'/>
                            </ul>
                              <p><a target='_blank' rel="noopener noreferrer"  href='https://discord-clone-gray-six.vercel.app/'>Live link</a></p>
                        </div>
                    </div>
                    <div className='project-pics'>
                        <div className='placeholderImgs'>
                            <img src='./project-pics/img-1.png'/>
                        </div>
                    </div>
                </div>
            </div>
             <div className='project-item'>
                <div className='project-item-title'>
                    <h2>Online E-Commerce Store</h2>
                </div>
                <div className='project-item-main'>
                    <div>
                        <p>Fully customizable E-commerce store with Client and Bussiness App</p>
                        <div className='project-techStack'>
                            <ul>
                                <Icons linkName='next' label='NextJs'/>
                                <Icons linkName='tailwind' label='Tailwind Css'/>
                                <Icons linkName='typescript' label='TypeScript'/>
                                <Icons linkName='react' label='React'/>
                                <Icons linkName='css' label='css'/>
                                <Icons linkName='postgresql' label='PostgreSql'/>
                                <Icons linkName='prismaOrm' label='prisma'/>
                                <Icons linkName='git' label='git'/>
                            </ul>
                        </div>
                        <p><a target='_blank' rel="noopener noreferrer"  href='https://ecommerce-store-lake-tau.vercel.app/'>Live link</a></p>
                    </div>
                    <div className='project-pics'>
                        <div className='placeholderImgs'>
                            <img src='./project-pics/img-2.png'/>
                        </div>
                    </div>
                </div>
            </div>
             <div className='project-item'>
                <div className='project-item-title'>
                    <h2>Drag and Drop WebSite Builder</h2>
                </div>
                <div className='project-item-main'>
                    <div>
                        <p>A customizable Drag & Drop Web building No-code Solution to build Websites</p>
                        <p><a target='_blank' rel="noopener noreferrer"  href='https://discord-clone-gray-six.vercel.app/'>Live link</a></p>
                        <div className='project-techStack'>
                            <ul>
                                <Icons linkName='next' label='NextJs'/>
                                <Icons linkName='typescript' label='TypeScript'/>
                                <Icons linkName='react' label='React'/>
                                <Icons linkName='css' label='css'/>
                                <Icons linkName='git' label='git'/>
                                <Icons linkName='mongodb' label='MongoDb'/>
                            </ul>
                        </div>
                    </div>
                    <div className='project-pics'>
                        <div className='placeholderImgs'>Placeholder img</div>
                    </div>
                </div>
            </div>
           
            
        </div>
    </div>
}