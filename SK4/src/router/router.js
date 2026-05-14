import express from 'express'
import { FullTime, PartTime, Contract } from '../controller/controller.js'
import budiKaburDariKandang from '../budiKaburDariKandang.js'

const router = express.Router()

router.post('/salary', (req, res) => {
    try {
        const { name, employeeType, baseSalary, hourlyRate, totalHours } = req.body



        if (employeeType === 'PartTime') {

            if (totalHours < 0|| hourlyRate < 0) {
                res.status(400).json({
                    message: 'HourlyRate dan TotalHours harus lebih atau sama dengan 0'
                })
            }

            if (!name || !employeeType || !hourlyRate || !totalHours) {
                res.status(400).json({
                    message: `dawg man... something's missing`
                })
            }


        } else if (employeeType === 'Fulltime' || employeeType === 'Contract') {
            if (!name || !employeeType || !baseSalary) {
                res.status(400).json({
                    message: `dawg man... something's missing`
                })
            }

            if (baseSalary < 0) {
                res.status(400).json({
                    message: 'BaseSalary harus lebih atau sama dengan 0'
                })
            }

        }


        let job

        if (employeeType === 'FullTime') {
            job = new FullTime(name, employeeType, baseSalary)
        } else if (employeeType === 'PartTime') {
            job = new PartTime(name, employeeType, hourlyRate, totalHours)
        } else if (employeeType === 'Contract') {
            const { name, employeeType, baseSalary } = req.body
            job = new Contract(name, employeeType, baseSalary)
        } else {
            res.status(400).json({
                message: 'wel wel wel, something is wrong'
            })
        }

        const finalSalary = job.calculateSalary()

        budiKaburDariKandang.push(
            name,
            employeeType,
            finalSalary
        )

        res.status(201).json({
            status: 'success',
            message: 'Berhasil Menambahkan Pekerjaan',
            budiKaburDariKandang
        })

    } catch (error) {
        res.status(500).json({
            message: 'something went wrong, check your code again'
        })
        throw error
    }


})

export default router