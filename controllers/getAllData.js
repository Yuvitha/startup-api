import { startups } from '../data/data.js'

export const getAllData = (req, res) => {

  let filteredData = startups

  const { industry, country, continent, is_seeking_funding, has_mvp, search } = req.query

  const allowedBooleans = ['true', 'false']

  if (is_seeking_funding && !allowedBooleans.includes(is_seeking_funding.toLowerCase())) {
    return res.status(400).json({ message: "Invalid value for is_seeking_funding. Please use only true or false" })
  }

  if (has_mvp && !allowedBooleans.includes(has_mvp.toLowerCase())) {
    return res.status(400).json({ message: "Invalid value for has_mvp. Please use only true or false" })
  }

  if (industry) {
    filteredData = filteredData.filter(startup =>
      startup.industry.toLowerCase() === industry.toLowerCase()
    )
  }

  if (country) {
    filteredData = filteredData.filter(startup =>
      startup.country.toLowerCase() === country.toLowerCase()
    )
  }

  if (continent) {
    filteredData = filteredData.filter(startup =>
      startup.continent.toLowerCase() === continent.toLowerCase()
    )
  }

  if (is_seeking_funding) {
    filteredData = filteredData.filter(startup =>
      startup.is_seeking_funding === (is_seeking_funding.toLowerCase() === 'true')
    )
  }

  if (has_mvp) {
    filteredData = filteredData.filter(startup =>
      startup.has_mvp === (has_mvp.toLowerCase() === 'true')
    )
  }

  if (search) {
    filteredData = filteredData.filter(startup =>
      startup.name.toLowerCase().includes(search.toLowerCase())
    )
  }

  res.json(filteredData)

}
