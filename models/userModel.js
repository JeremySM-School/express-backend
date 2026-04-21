const pool = require('./dbConnection');
async function getAllUsers(){
    const queryText = "SELECT * FROM users";
    const result = await pool.query(queryText);
    return result.rows;
}

async function getOneUserById(id){
    const queryText = "SELECT * FROM users where id= $1";
    const values = [id];
    const result = await pool.query(queryText, values);
    return result.rows[0];
}

async function deleteUser(id){
    const queryText = "DELETE FROM users WHERE id =$1";
    const values = [id];
    const result = await pool.query(queryText, values);
    return result.rowCount;

}

async function addUser(name, email, password, preferences = []) {
    const queryText = `
        INSERT INTO users (name, email, password, preferred_categories) 
        VALUES ($1, $2, $3, $4) 
        RETURNING id, name, email, preferred_categories`;
    
    const values = [name, email, password, preferences];
    const result = await pool.query(queryText, values);
    return result.rows[0];
}

async function verifyUser(email, password) {
    const queryText = "SELECT * FROM users WHERE email = $1 AND password = $2";
    const values = [email, password];
    const result = await pool.query(queryText, values);
    return result.rows[0];
}
module.exports = {
    getAllUsers,
    getOneUserById,
    deleteUser,
    addUser,
    verifyUser
};