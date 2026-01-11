import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

const accordionItems = [
  {
    title: 'Product Information', 
    description: 'Lorem text 1', 
    id: crypto.randomUUID()},
  {
    title: 'Shipping Details',
    description: 'Lorem text 2',
    id: crypto.randomUUID()},
  {
    title: 'Return Policy',
    description: 'Lorem text 3',
    id: crypto.randomUUID()},
]

const AccordionDemo = () => {
    return (
    <Accordion
      type="single"
      collapsible
      className={cn(
        "w-full max-w-100",
        "border border-primary",
        "p-2 rounded-[6px]",
        "shadow-lg"
      )}
    >
      {accordionItems.map(({ id, title, description }) => (
        <AccordionItem value={id} key={id}>
          <AccordionTrigger>{title}</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            <p>{description}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export default AccordionDemo