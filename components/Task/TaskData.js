import { Image } from 'react-native';

const taskData = [
  {
    id: 1,
    title: "Complete Coding Assignment",
    description: "Complete the project for INF657",
    category: "Work",
    dateTime: "March 27, 2026 at 11:59 PM",
    image: require('../../assets/task1image.png'),
  },
  {
    id: 2,
    title: "Feed Pets",
    description: "Feed the pets and give them water",
    category: "Home",
    dateTime: "March 26, 2026 at 7:00 AM",
    image: require('../../assets/task2image.png'),
  },
  {
    id: 3,
    title: "Shopping",
    description: "Buy fruits and vegetables",
    category: "Errands",
    dateTime: "March 28, 2026 at 10:30 AM",
    image: require('../../assets/task3image.png'),
  },
];

export default taskData;