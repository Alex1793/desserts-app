import style from './Cart.module.css'
import cakeImg from '../../public/assets/images/illustration-empty-cart.svg'

export function Cart () {
    return (
        <div className={style.cart__wrapper}>
            <h2 className={style.cart_descr}>Your Cart (0)</h2>
            <img className={style.cart_img} src={cakeImg} alt="img" />
            <div className={style.cart_text}>Your added items will appear here</div>
        </div>
    )
}