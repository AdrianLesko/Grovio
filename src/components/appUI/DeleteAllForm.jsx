import { useItemContext } from '../../context/ItemContext.jsx'

export default function DeleteAllForm ({ items }){

  const {deleteBoughtItems, setModalType, setIsOpen } = useItemContext() 
  const count = items?.filter(item => item.isBought).length

  const handleSubmit = (e) => {
    e.preventDefault()
    deleteBoughtItems()
    setIsOpen(false)
    setModalType(null)
  }

  return (
    <form onSubmit={e => handleSubmit(e)}>
      <fieldset className='flex flex-col justify-between items-center'>
        <p className='font-semibold text-xl w-full text-center'>{`Vymazať všetky označené? (${count})`}</p>
        <div className='flex gap-2 justify-center mt-8'>
          <button className='btn' type='button' onClick={() => {
            setIsOpen(false)
            setModalType(null)
          }}>Zrušiť</button>
          <button className='btn btn-primary' type='submit'>Vymazať</button>
        </div>
      </fieldset>
    </form>
  )
}