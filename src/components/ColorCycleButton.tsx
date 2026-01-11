import { Button } from '@/components/ui/button'
import { useState } from 'react'

const states = [
		{ color: 'bg-red-500', label: 'Red' },
    { color: 'bg-green-500', label: 'Green' },
	  { color: 'bg-blue-500', label: 'Blue' },
]

const ColorCycleButton = () => {
	const [color, setColor] = useState(0)

	const { color: bgColor, label } = states[color]

	const nextColor = () => {
		setColor((prev) => prev !== states.length - 1 ? prev + 1 : 0)
	}

	return (
	<>
		<Button
				onClick={nextColor}
				className={
					`${bgColor} min-w-[120px]  text-white hover:opacity-80 
					transition-all duration-200`
				}
				variant='custom'
			>
				{label}
		</Button>
	</>
	)
}

export default ColorCycleButton