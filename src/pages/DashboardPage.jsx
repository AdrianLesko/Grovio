import Header from '../components/appUI/Header.jsx'
import Hero from '../components/appUI/Hero.jsx'
import Modal from '../components/appUI/Modal.jsx'

import AddForm from '../components/appUI/AddForm.jsx'
import EditForm from '../components/appUI/EditForm.jsx'
import DeleteAllForm from '../components/appUI/DeleteAllForm.jsx'

import {useItems} from '../hooks/useItems'
import {ItemContext} from '../context/ItemContext.jsx'

import ToastError from '../components/appUI/Toast.jsx'
import BottomBar from '../components/appUI/BottomBar.jsx'




export default function DashboardPage () {


  const { 
    error,
    setError,
    group,
    leaveOrDeleteGroup,
    reorderItems,
    items,
    isOpen,
    setIsOpen, 
    isLoading,
    modalType, 
    setModalType, 
    itemToEdit, 
    addItem, deleteItem, deleteBoughtItems, toggleItem, openEdit, updateItem} = useItems()


  return (


    <>
      <ItemContext.Provider value={{group, leaveOrDeleteGroup, reorderItems, items,isLoading, setModalType, setIsOpen, addItem, updateItem, deleteItem, deleteBoughtItems, toggleItem, openEdit, itemToEdit}}>
          <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
            {modalType === 'add' && <AddForm setOpen={setIsOpen} />}
            {modalType === 'edit' && <EditForm setOpen={setIsOpen} />}
            {modalType === 'deleteAll' && <DeleteAllForm items={items}/>}
          </Modal>

          <ToastError error={error} setError={setError}/>

    
          <div className='flex flex-col bg-base-200'>
              <Header />
              
              <Hero />

              <BottomBar items={items} setIsOpen={setIsOpen} setModalType={setModalType}/>
          </div>
        </ItemContext.Provider>
    </>
  )
}