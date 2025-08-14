import './Header.css'
import logo from '../images/Logo Yummy.png'
import yummy from '../images/yummy1.jpg'

export const Header = () => {
    return (
        
        <header>
            <div className='container'>
                <div className='header-nav-wrapper'>
                <img src={logo} alt="logo" />
                <div className='header-nav'>
                    <a href="/">Порада від Ямі</a>
                    <a href="/">Мої улюбленній солодощі</a>
                </div>

            </div>
            <div className='header-content-wrapper'>
                <div className='header-content'>
                    <h1>YUMMY <span>PUG</span></h1>
                    <p>Всім привіт, я Ямі і я мопс, який дуже сильно полюбляє солодощі. Сьогодні я розкажу вам, чому саме солодощі і чому вони так важливі в нашому житті.Доречі, моє імʼя з англійської мови перекладається як “Смачний”.</p>
                    <button>Мої улюбленні солодощі</button>

                </div>
                <div>
                    <img src={yummy} alt="yummy" />
                </div>

            </div>
            </div>
            
        </header>
    )
}