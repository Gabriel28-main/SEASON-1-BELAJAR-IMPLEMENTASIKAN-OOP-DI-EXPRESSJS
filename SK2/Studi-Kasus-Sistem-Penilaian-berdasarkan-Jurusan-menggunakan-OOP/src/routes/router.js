import express from 'express'
import { RPL, TKJ, DKV } from '../controller/controller.js'
import woilah from '../woilah.js'

const router = express.Router()

router.post('/student', (req, res) => {
    try {
        const { name, major, scores } = req.body

        let jurusan

        if (major === "RPL") {
            jurusan = new RPL(name, major, scores)
        } else if (major === "TKJ") {
            jurusan = new TKJ(name, major, scores)
        } else if (major === "DKV") {
            jurusan = new DKV(name, major, scores)
        } else {
            return res.status(400).json({
                status: "error",
                message: "something went wrong"
            })
        }

        const finalScore = jurusan.calculateScores()

        woilah.push({
            name,
            major,
            scores,
            finalScore
        })

        res.status(201).json({
            status: "success",
            message: "woilah berhasil cik",
            data: {
                name,
                major,
                scores,
                finalScore
            }
        })

    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        })
    }
})

router.get('/student', (req, res) => {
    res.status(200).json({
        woilah
    })
})

export default router