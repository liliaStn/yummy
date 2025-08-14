import './Footer.css'
import logo2 from '../images/Logo Yummy w(1).png'
export const Footer = () => {
    return (
        <footer>
            <div className='container content-wrapper'>
                <img src={logo2} alt="logo" />
                <h3>Приєднуйся і живи зі мною у світі солодощів!</h3>

            </div>
        </footer>
    )
}