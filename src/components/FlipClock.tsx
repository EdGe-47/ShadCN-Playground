import FlipClock from "@/components/ui/flip-clock";

const FlipClockDemo = () => {
	const deadline = new Date('2026-01-31T23:59:59')
	
  return (
		<div className="flex flex-col items-center gap-2">
			<h2>Осталось дней - часов - минут - секунд</h2>
			<FlipClock 
				size={"custom"}
				variant={'default'}
				countdown={true}
				targetDate={deadline}
			/>
		</div>
	);
}

export default FlipClockDemo