import { TextLoop } from '@/components/motion-primitives/text-loop';

const MotionText = () => {
  return (
    <TextLoop className='font-mono text-sm'>
      <span>How can I assist you today?</span>
      <span>Generate a logo</span>
      <span>Create a component</span>
      <span>Draw a diagram</span>
    </TextLoop>
  );
}

export default MotionText