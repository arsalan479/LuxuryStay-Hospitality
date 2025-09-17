import reservationroom from "../Models/Reservation.model.js";

export const createReservation = async (req, res) => {
  const guestId = req.user.id;
  const { roomId } = req.params;
  const { checkIn, checkOut, services } = req.body;

  try {
    const response = await reservationroom.create({
      guestId,
      roomId,
      checkIn,
      checkOut,
      services,
    });
    return res.status(201).json({ result: response });
  } catch (error) {
    return res.status(500).json({ err: error.message });
  }
};
