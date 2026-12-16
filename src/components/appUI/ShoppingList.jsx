import Item from './Item'
import { useItemContext } from './../../context/ItemContext'

import { DndContext, closestCenter, useSensor, useSensors, PointerSensor} from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'

export default function ShoppingList ({ filterVal }) {
  const { items, isLoading, reorderItems } = useItemContext()
  const unboughtItems = items.filter(item => !item.isBought)
  const boughtItems = items.filter(item => item.isBought)

  const sortedItems = unboughtItems.concat(boughtItems)

  
  const sensors = useSensors(useSensor( PointerSensor, { activationConstraint: {
    distance: 8
  }}))

  const handleDragEnd = (event) => {
    const {active, over} = event

    if (!over || (active.id === over.id)) return

    const oldIndex = unboughtItems.findIndex(item => active.id === item.id)
    const newIndex = unboughtItems.findIndex(item => over.id === item.id)

    if ((oldIndex === -1) || (newIndex === -1)) return

    const newUnboughtItems = arrayMove(unboughtItems, oldIndex, newIndex)
    reorderItems(newUnboughtItems)
  }
 

  const filterItems = () => {
    switch (filterVal) {
      case 'all': return sortedItems;
      case 'to-buy': return items.filter(item => !item.isBought);
      case 'bought': return items.filter(item => item.isBought);
      default: return items
    }
  }

  const filteredItems = filterItems()

  return !(isLoading && items.length === 0) ?
    filteredItems.length > 0 ?
    (
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={unboughtItems.map(item => item.id)} strategy={verticalListSortingStrategy}>
          <ul className='list rounded-box h-full flex flex-col gap-2'>
            {filteredItems.map(item => <Item item={item} key={item.id} />)}
          </ul>
        </SortableContext>
      </DndContext>
    ) :
    (
      <div className='bg-base-200 rounded-box h-full flex flex-col gap-1 items-center justify-center'>
        <span className='text-base-content/60 font-medium'>Zatiaľ žiadne položky.</span>
      </div>
    )
  :
  (
    <div className='bg-base-200 rounded-box h-full flex flex-col gap-1 items-center justify-center'>
      <span className='loading loading-spinner text-primary'></span>
    </div>
  )
}
