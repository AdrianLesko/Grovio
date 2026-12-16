import mongoose from 'mongoose'

const itemSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
    maxlength: 50,
  }, 
  quantity: {
    type: Number,
    default: () => 1,
  },
  unit: {
    type: String,
    default: () => 'KS'
  },
  isBought: {
    type: Boolean,
    default: () => false
  }, 
  createdAt: {
    type: Date,
    default: () => Date.now()
  },
  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
    index: true,
    required: true
  },
  order: {
    type: Number,
    default: () => 0
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
})

itemSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString(),
    delete ret._id,
    delete ret.__v
  }
})


export default mongoose.model('Item', itemSchema)