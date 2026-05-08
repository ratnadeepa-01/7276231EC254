# Stage 1

The notification system is mainly used to send placement-related updates to students such as interview schedules, results, and announcements. Users first log in to the system and then they can view their notifications. REST APIs are used for communication between frontend and backend because they are simple and easy to use. Important APIs in the system include login API, get notifications API, mark notification as read API, and send notification API. JSON format is used because it is lightweight and easy to understand.
# Stage 2

For storing notification data, I would use MongoDB because notification data increases very quickly and MongoDB can handle large amounts of data easily. Each notification contains details like student ID, message, type, and read status. When the number of notifications becomes very large, performance may reduce. To improve this, indexing, pagination, and caching can be used. Old notifications can also be stored separately to improve speed.
# Stage 3

The given SQL query becomes slow because the notifications table contains millions of records. Also, using SELECT * fetches unnecessary data. To improve performance, indexes should be created on important columns like studentID, isRead, and createdAt. Only required columns should be fetched instead of all columns. The notificationType field is useful because it helps users filter notifications like results, events, or placement updates.
# Stage 4

The system becomes slow because notifications are fetched from the database every time the page loads. To improve performance, pagination can be used so only a small number of notifications are loaded at once. Caching can also reduce database load and improve speed. Lazy loading can be used to load notifications only when needed. Database indexing also helps improve query speed.
# Stage 5

The current notification process is slow because notifications are sent one by one to all students. If any failure happens, some users may not receive notifications. A better solution is using a queue-based system where notifications are stored in a queue and processed in batches. This improves speed, reduces server load, and makes the system more reliable for large numbers of users.
# Stage 6

In this stage, notifications are displayed based on priority so that important updates appear first. Priority can be decided using notification type and timestamp. For example, Placement and Result notifications can be given higher priority than normal Event notifications. After fetching notifications from the API, they are sorted based on priority and latest timestamp. This helps users quickly view important notifications and improves overall user experience.