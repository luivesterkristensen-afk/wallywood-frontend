import { Request, Response } from 'express'
import { prisma } from '../prisma.js'

class userRatingController {

    // FÅ ALLE BRUGERBEDØMMELSER
    getRecords = async(req: Request, res: Response) => {
        try {
            const data = await prisma.userRating.findMany({

            })
            res.json(data)
        } catch (error) {
            console.error(`Der er en fejl ved at hente brugerbedømmelser ${error}`)
        }
    }

    // FÅ EN ENKELT BRUGERBEDØMMELSE UD
    getRecord = async(req: Request, res: Response) => {
        try {
            const id = Number(req.params.id)
            const data = await prisma.userRating.findUnique({
                where: {
                    id: id
                }
            })
            res.json(data)
        } catch (error) {
            console.error(`kunne ikke finde brugerbedømmelsen pga. ${error}`);
        }
    }

    // LAV EN BRUGERBEDØMMELSE
    createRecord = async(req: Request, res: Response) => {
            const { ...userRatingData } = req.body


            try {
                const data = await prisma.userRating.create({
                    data: {
                        id: userRatingData.id,
                        userId: userRatingData.userId,
                        posterId: userRatingData.posterId,
                        numStars: userRatingData.numStars,
                        createdAt: userRatingData.createdAt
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

        // OPDATER EN EKSISTERENDE BRUGERBEDØMMELSE
        updateRecord = async(req: Request, res: Response) => {
            const { id } = req.params
            const { ...userRatingData } = req.body

            try {
                const data = await prisma.userRating.update({
                    where: {id: Number(id)},
                    data: {
                       ...userRatingData
                    }
                })
                res.json(data)
            } catch (error) {
                console.error(`Fejl ved at opdatere denne brugerbedømmelse: ${error}`)
            }
        }

        // SLET EN BRUGERBEDØMMELSE
        deleteRecord = async(req: Request, res: Response) => {
        try {
            const id = Number(req.params.id)
            const userRatingDelete = await prisma.userRating.delete({
                where: {
                    id: id
                }
            })
            return res.json(userRatingDelete);
        } catch (error) {
           console.error(`Der er en fejl ved at slette denne brugerbedømmelse: ${error}`)
        }
    }
}

export const UserRatingController = new userRatingController()