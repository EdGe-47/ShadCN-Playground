import AccordionDemo from '@/components/AccordionDemo'
import ColorCycleButton from '@/components/ColorCycleButton'
import PopoverDemo from '@/components/PopoverDemo'
import DatePickerDemo from '@/components/DatePickerDemo'
import CardDemo from '@/components/Card'
import MotionText from '@/components/MotionText'
import FlipClockDemo from '@/components/FlipClock'
import AvatarsGroup from '@/components/AvatarsGroup'
import { ModeToggle } from './mode-toogle'

const ShadCNPlayground = () => {
  return (
    <div className="px-4">
      <header className="flex items-center justify-center gap-4 mx-auto py-4">
        <h1 className="text-2xl font-semibold text-center">ShadCN playground</h1>
				<ModeToggle />
      </header>
      <div className="grid grid-cols-3 gap-4 place-items-center">
        <ColorCycleButton />
        <AccordionDemo />
        <PopoverDemo />
        <DatePickerDemo />
        <CardDemo />
        <MotionText />
        <FlipClockDemo />
        <AvatarsGroup />
      </div>
    </div>
  )
}

export default ShadCNPlayground