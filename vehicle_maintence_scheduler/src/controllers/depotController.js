const axios = require('axios');
const Log = require('../../../logging_middleware/logger');
const ACCESS_TOKEN =
'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyYXRuYWRlZXBhLmVjMjNAYml0c2F0aHkuYWMuaW4iLCJleHAiOjE3NzgyMzc4MTAsImlhdCI6MTc3ODIzNjkxMCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImY1NWIzMjI0LTQ1Y2YtNDhlMS05N2ZhLWEzOGZiYzllYjhkZCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InJhdG5hZGVlcGEiLCJzdWIiOiJjN2Y0YWJiOC1hYjk2LTRiMjItYjcxNi01ZmM3ZmQ0YWRkOTMifSwiZW1haWwiOiJyYXRuYWRlZXBhLmVjMjNAYml0c2F0aHkuYWMuaW4iLCJuYW1lIjoicmF0bmFkZWVwYSIsInJvbGxObyI6IjczNzYyMzFlYzI1NCIsImFjY2Vzc0NvZGUiOiJ1S2FKZm0iLCJjbGllbnRJRCI6ImM3ZjRhYmI4LWFiOTYtNGIyMi1iNzE2LTVmYzdmZDRhZGQ5MyIsImNsaWVudFNlY3JldCI6IlVjRnlVRkdWakRQd0FoTXAifQ.lGtXZILSC754pymOj6s_AdJL2T-MT578G7cNpX5OScI';
const headers = {
    Authorization: `Bearer ${ACCESS_TOKEN}`
};
const getDepots = async (req, res) => {
    try {
        await Log(
            'backend',
            'info',
            'controller',
            'Fetching depot data'
        );
        const response = await axios.get(
            'http://4.224.186.213/evaluation-service/depots',
            { headers }
        );
        res.status(200).json({
            success: true,
            data: response.data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching depots'
        });
    }
};
const getVehicles = async (req, res) => {
    try {
        await Log(
            'backend',
            'info',
            'controller',
            'Fetching vehicle data'
        );
        const response = await axios.get(
            'http://4.224.186.213/evaluation-service/vehicles',
            { headers }
        );
        res.status(200).json({
            success: true,
            data: response.data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching vehicles'
        });
    }
};
const scheduleMaintenance = async (req, res) => {
    try {
        await Log(
            'backend',
            'info',
            'service',
            'Starting scheduling algorithm'
        );
        const depotResponse = await axios.get(
            'http://4.224.186.213/evaluation-service/depots',
            { headers }
        );
        const vehicleResponse = await axios.get(
            'http://4.224.186.213/evaluation-service/vehicles',
            { headers }
        );
        const depots = depotResponse.data.depots;
        const vehicles = vehicleResponse.data.vehicles;
        vehicles.sort((a, b) => b.Impact - a.Impact);
        const result = [];
        for (let depot of depots) {
            let remainingHours = depot.MechanicHours;
            let assignedTasks = [];
            for (let vehicle of vehicles) {
                if (
                    !vehicle.assigned &&
                    vehicle.Duration <= remainingHours
                ) {
                    assignedTasks.push({
                        TaskID: vehicle.TaskID,
                        Duration: vehicle.Duration,
                        Impact: vehicle.Impact
                    });
                    remainingHours -= vehicle.Duration;
                    vehicle.assigned = true;
                }
            }
            result.push({
                DepotID: depot.ID,
                TotalMechanicHours: depot.MechanicHours,
                RemainingHours: remainingHours,
                AssignedTasks: assignedTasks
            });
        }
        await Log(
            'backend',
            'info',
            'service',
            'Scheduling completed successfully'
        );
        res.status(200).json({
            success: true,
            totalDepots: result.length,
            schedule: result
        });
    } catch (error) {

        await Log(
            'backend',
            'error',
            'service',
            'Scheduling algorithm failed'
        );
        res.status(500).json({
            success: false,
            message: 'Scheduling failed',
            error: error.message
        });
    }
};
module.exports = {
    getDepots,
    getVehicles,
    scheduleMaintenance
};