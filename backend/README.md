# Documents Backend

## Setup
1. **Database**: Ensure you have a PostgreSQL database named `documents_db`.
2. **Table**: Run the following SQL to create the table and insert sample data:
   ```sql
   CREATE TABLE IF NOT EXISTS documents (
     id SERIAL PRIMARY KEY,
     title VARCHAR(255) NOT NULL,
     description TEXT,
     file_path VARCHAR(255) NOT NULL,
     access_type VARCHAR(50)
   );

   INSERT INTO documents (title, description, file_path, access_type) 
   VALUES ('SIP', 'Signal Plan', '/docs/sample.pdf', 'Static');
   ```
3. **Configuration**: Update `config/db.js` with your actual PostgreSQL password.
4. **Install**: 
   ```bash
   npm install
   ```
5. **Run**:
   ```bash
   node server.js
   ```

## Public Service
To test with the mobile app, start **ngrok**:
```bash
npx ngrok http 3000
```
Then copy the ngrok URL into the mobile app's `.env` file for `EXPO_PUBLIC_API_URL`.
