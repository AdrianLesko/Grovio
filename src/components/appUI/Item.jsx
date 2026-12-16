
import { useItemContext } from './../../context/ItemContext'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

import { Trash, Pencil, GripVertical} from 'lucide-react'


export default function Item ( { item } ) {
  const { deleteItem, toggleItem, openEdit, isLoading} = useItemContext()
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging} = useSortable({id: item.id, disabled: item.isBought})
  const style = {
    transform: CSS.Translate.toString(transform),
    transition
  }
  
  return (
    <li className={`p-4 py-2.5 flex flex-row justify-between items-center border border-base-300 rounded-xl shadow-sm hover:shadow-md hover:cursor-pointer hover:select-none
    transition-shadow ${isDragging ? 'z-10 opacity-75' : ''} ${item.isBought ? 'bg-base-200/50 opacity-60' : 'bg-base-100'}`}
      onClick={() => toggleItem(item)}
      ref={setNodeRef}
      style={style}
    >
      <div className='flex items-center gap-3 flex-1 min-w-0'>
        <button
          className='touch-none cursor-grab active:cursor-grabbing'
          type='button' onClick={e => e.stopPropagation()} disabled={item.isBought}
          ref={setActivatorNodeRef}
          {...attributes}
          {...listeners}
          
        >
            <GripVertical className='size-4' />
        </button>
        <input type='checkbox' className='checkbox checkbox-sm checkbox-primary' checked={item.isBought} onClick={e => e.stopPropagation()} onChange={() => toggleItem(item)}/>
          <div className='flex flex-row gap-2 items-center'>
            <h3 className={`text-base wrap-break-word font-semibold ${item.isBought ? 'line-through text-base-content/40' : 'text-base-content'}`}>
              {item.title}
            </h3>
            <span className='badge badge-sm badge-soft shrink-0'>{item.quantity} {item.unit}</span>
            <span className='badge badge-sm badge-primary'>{item.addedBy?.username}</span>
          </div>
      </div>

      

      <div className='flex flex-row gap-1 shrink-0'>
        <button type='button' className='btn btn-ghost btn-sm btn-square hover:text-base-content'
          onClick={(e) => {
            e.stopPropagation()
            openEdit(item)
          }}
        >
          <Pencil className='size-4 text-base-content'/>
        </button>

        <button type='button' className='btn btn-ghost btn-sm btn-square hover:text-error' disabled={isLoading}
          onClick={(e) => {
            e.stopPropagation()
            deleteItem(item)
          }}
        >
          <Trash className='size-4 text-base-content' />
        </button>
      </div>
    </li>
  )
}