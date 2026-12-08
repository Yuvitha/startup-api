import { startups } from '../data/data.js'

export const getDataById = (req, res) => {

  const { id } = req.params

  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ message: "Invalid id. Please use a whole number, e.g. /api/startups/5" })
  }

  const startup = startups.find(startup => startup.id === Number(id))

  if (!startup) {
    return res.status(404).json({ message: `No startup found with id ${id}` })
  }

  res.json(startup)
}
