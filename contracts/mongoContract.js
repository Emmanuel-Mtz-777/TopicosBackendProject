import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
const userDb = process.env.NOMGODB_USER;
const passwordDb = process.env.NOMGODB_PASSWORD;
const uri=`mongodb+srv://${userDb}:${passwordDb}@projects.iuz7uy9.mongodb.net/?appName=projects
`
mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})

.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

export default mongoose;