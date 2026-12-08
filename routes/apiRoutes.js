import express from 'express'
import { getAllData } from '../controllers/getAllData.js'
import { getDataByPathParams } from '../controllers/getDataByPathParams.js'
import { getDataById } from '../controllers/getDataById.js'

export const apiRouter = express.Router()

apiRouter.get('/', getAllData)

// Must be registered BEFORE '/:field/:term', otherwise that route would catch /startups/5
apiRouter.get('/startups/:id', getDataById)

apiRouter.get('/:field/:term', getDataByPathParams)
