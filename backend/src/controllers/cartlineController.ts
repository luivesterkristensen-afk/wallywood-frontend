import { Request, Response } from 'express'
import { prisma } from '../prisma.js'

class cartlineController {

    // FÅ ALLE KURVLINJER
    getRecords = async(req: Request, res: Response) => {
        try {
            const data = await prisma.cartlines.findMany({

            })
            res.json(data)
        } catch (error) {
            console.error(`Der er en fejl ved at hente kurvlinjer ${error}`)
        }
    }

    // FÅ EN ENKELT KURVLINJE UD
    getRecord = async(req: Request, res: Response) => {
        try {
            const id = Number(req.params.id)
            const data = await prisma.cartlines.findUnique({
                where: {
                    id: id
                }
            })
            res.json(data)
        } catch (error) {
            console.error(`kunne ikke finde kurvlinjen pga. ${error}`);
        }
    }

    // LAV EN KURVLINJE
    createRecord = async(req: Request, res: Response) => {
            const { ...cartlineData } = req.body


            try {
                const data = await prisma.cartlines.create({
                    data: {
                        id: cartlineData.id,
                        userId: cartlineData.userId,
                        posterId: cartlineData.posterId,
                        quantity: cartlineData.quantity,
                        createdAt: cartlineData.createdAt
                    }
                })
                res.json(data)
            } catch (error) {
                console.error(`Kunne ikke oprette user rating, fordi: ${error}`)
                res.status(500).json({
                    message: "Kunne ikke oprette userRating",
                    error: String(error)
                })
            }
        }

        // OPDATER EN EKSISTERENDE KURVLINJE
        updateRecord = async(req: Request, res: Response) => {
            const { id } = req.params
            const { ...cartlineData } = req.body

            try {
                const data = await prisma.cartlines.update({
                    where: {id: Number(id)},
                    data: {
                       ...cartlineData
                    }
                })
                res.json(data)
            } catch (error) {
                console.error(`Fejl ved at opdatere denne kurvlinje: ${error}`)
            }
        }

        // SLET EN KURVLINJE
        deleteRecord = async(req: Request, res: Response) => {
        try {
            const id = Number(req.params.id)
            const cartlineDelete = await prisma.cartlines.delete({
                where: {
                    id: id
                }
            })
            return res.json(cartlineDelete);
        } catch (error) {
           console.error(`Der er en fejl ved at slette denne kurvlinje: ${error}`)
        }
    }
}

export const CartlineController = new cartlineController()