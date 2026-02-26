// const router = require("express").Router();
// const User = require("../models/User");
// const auth = require("../middleware/auth");

// // ❤️ Like / Unlike Song
// router.post("/like/:songId", auth, async (req, res) => {
//   const user = await User.findById(req.user.id);

//   const exists = user.likedSongs.includes(req.params.songId);

//   if (exists) {
//     user.likedSongs = user.likedSongs.filter(
//       id => id.toString() !== req.params.songId
//     );
//   } else {
//     user.likedSongs.push(req.params.songId);
//   }

//   await user.save();
//   res.json(user.likedSongs);
// });

// // 📂 Create Playlist
// router.post("/playlist", auth, async (req, res) => {
//   const user = await User.findById(req.user.id);

//   user.playlists.push({
//     name: req.body.name,
//     songs: []
//   });

//   await user.save();
//   res.json(user.playlists);
// });

// // ➕ Add Song To Playlist
// router.post("/playlist/:playlistId/:songId", auth, async (req, res) => {
//   const user = await User.findById(req.user.id);

//   const playlist = user.playlists.id(req.params.playlistId);
//   if (!playlist) return res.status(404).json("Playlist not found");

//   if (!playlist.songs.includes(req.params.songId)) {
//     playlist.songs.push(req.params.songId);
//   }

//   await user.save();
//   res.json(playlist);
// });

// module.exports = router;