import './App.css'
import { Cart } from './components/Cart'
import { Desserts } from './components/Desserts'

function App() {

	return (
		<div className='container'>
			<Desserts/>
			<Cart/>
		</div>
	)
}

export default App
