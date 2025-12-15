const bcrypt = require('bcryptjs')

async function generateAdminPassword() {
  const password = 'admin123'
  const hashedPassword = await bcrypt.hash(password, 12)
  
  console.log('Password:', password)
  console.log('Hashed Password:', hashedPassword)
  console.log('')
  console.log('SQL Query:')
  console.log(`INSERT INTO users (email, name, username, nis, password, role, is_active) VALUES ('admin@smklppmri2.sch.id', 'Administrator SMK LPPMRI 2', 'admin', '3114891191', '${hashedPassword}', 'admin', true);`)
}

generateAdminPassword().catch(console.error)