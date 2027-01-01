import { Router } from 'express'
import healthRoutes from './healthRoutes.js'

const router = Router()
router.use('/health', healthRoutes)
// Mount future module routers here, behind auth and business-scope middleware
export default router
