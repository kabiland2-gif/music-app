const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Song = require("./models/Song");

dotenv.config();
connectDB();

const seedSongs = async () => {
  try {
    await Song.deleteMany();

    const songs = [
      {
        title: "Dream Escape",
        artist: "SoundHelix",
        image: "https://picsum.photos/400?random=1",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      },
      {
        title: "Ocean Waves",
        artist: "SoundHelix",
        image: "https://picsum.photos/400?random=2",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      },
      {
        title: "Midnight Drive",
        artist: "SoundHelix",
        image: "https://picsum.photos/400?random=3",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      },
      {
        title: "Skyline",
        artist: "SoundHelix",
        image: "https://picsum.photos/400?random=4",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      },
      {
        title: "Golden Lights",
        artist: "SoundHelix",
        image: "https://picsum.photos/400?random=5",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
      },
      {
        title: "Night Pulse",
        artist: "SoundHelix",
        image: "https://picsum.photos/400?random=6",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
      },
      {
        title: "Neon Streets",
        artist: "SoundHelix",
        image: "https://picsum.photos/400?random=7",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
      },
      {
        title: "Sunset Horizon",
        artist: "SoundHelix",
        image: "https://picsum.photos/400?random=8",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
      },
      {
        title: "Future Bass",
        artist: "SoundHelix",
        image: "https://picsum.photos/400?random=9",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
      },
      {
        title: "Crystal Night",
        artist: "SoundHelix",
        image: "https://picsum.photos/400?random=10",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
      },
    ];

    await Song.insertMany(songs);

    console.log("🔥 10 Premium Demo Songs Inserted Successfully!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedSongs();