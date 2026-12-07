import { Router } from 'express'
import { Role } from '../generated/prisma/enums.js'
import { authController } from '../controllers/authController.js'
import { CartlineController } from '../controllers/cartlineController.js'

const router = Router()

router.get('/', CartlineController.getRecords)
router.get('/:id', CartlineController.getRecord)
router.delete('/:id', authController.authorize, authController.requireRole(Role.ADMIN), CartlineController.deleteRecord)
router.put('/:id', authController.authorize, authController.requireRole(Role.ADMIN), CartlineController.updateRecord)
router.post('/', authController.authorize, authController.requireRole(Role.ADMIN), CartlineController.createRecord)

export default router