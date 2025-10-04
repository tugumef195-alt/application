# Check if port 5000 is available
netstat -an | findstr :5000

# If port is busy, change PORT in backend/.env