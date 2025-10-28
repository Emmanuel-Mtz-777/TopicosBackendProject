import mongoose from 'mongoose';

const uri='mongodb+srv://leviek777:lQWWYaYG5I6B4Yxj@projects.iuz7uy9.mongodb.net/?appName=projects'

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})

.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

export default mongoose;