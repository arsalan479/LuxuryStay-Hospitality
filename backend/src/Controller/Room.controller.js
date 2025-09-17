import rooms from "../Models/Room.model.js";

export const createRoom = async (req, res) => {
  try {
    const room = await rooms.create(req.body);
    return res.status(201).json(room);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getRooms = async (req, res) => {
  try {
    const roomsdata = await rooms.find();
    return res.status(200).json(roomsdata);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateRoomStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const room = await rooms.findByIdAndUpdate(id, { status }, { new: true });

    return res.status(200).json(room);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

