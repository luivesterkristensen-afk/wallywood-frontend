import { Router } from 'express'
import { Role } from '../generated/prisma/enums.js'
import { authController } from '../controllers/authController.js'
import { UserRatingController } from '../controllers/userRatingController.js'

const router = Router()

router.get('/', UserRatingController.getRecords)
router.get('/:id', UserRatingController.getRecord)
router.delete('/:id', authController.authorize, authController.requireRole(Role.ADMIN), UserRatingController.deleteRecord)
router.put('/:id', authController.authorize, authController.requireRole(Role.ADMIN), UserRatingController.updateRecord)
router.post('/', authController.authorize, authController.requireRole(Role.ADMIN), UserRatingController.createRecord)

export default router