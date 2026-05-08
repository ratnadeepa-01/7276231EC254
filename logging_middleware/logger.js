const axios = require('axios');
const Log = async (
    stack,
    level,
    packageName,
    message
) => {
    try {
        const response = await axios.post(
            'http://4.224.186.213/evaluation-service/logs',
            {
                stack,
                level,
                package: packageName,
                message
            },
            {
                headers: {
Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyYXRuYWRlZXBhLmVjMjNAYml0c2F0aHkuYWMuaW4iLCJleHAiOjE3NzgyMzc4MTAsImlhdCI6MTc3ODIzNjkxMCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImY1NWIzMjI0LTQ1Y2YtNDhlMS05N2ZhLWEzOGZiYzllYjhkZCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InJhdG5hZGVlcGEiLCJzdWIiOiJjN2Y0YWJiOC1hYjk2LTRiMjItYjcxNi01ZmM3ZmQ0YWRkOTMifSwiZW1haWwiOiJyYXRuYWRlZXBhLmVjMjNAYml0c2F0aHkuYWMuaW4iLCJuYW1lIjoicmF0bmFkZWVwYSIsInJvbGxObyI6IjczNzYyMzFlYzI1NCIsImFjY2Vzc0NvZGUiOiJ1S2FKZm0iLCJjbGllbnRJRCI6ImM3ZjRhYmI4LWFiOTYtNGIyMi1iNzE2LTVmYzdmZDRhZGQ5MyIsImNsaWVudFNlY3JldCI6IlVjRnlVRkdWakRQd0FoTXAifQ.lGtXZILSC754pymOj6s_AdJL2T-MT578G7cNpX5OScI'                }
            }
        );
        console.log(response.data);
    } catch (error) {
        console.log('Logging Failed');
        console.log(error.response?.data || error.message);
    }
};
module.exports = Log;