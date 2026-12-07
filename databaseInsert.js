"use strict";
const db = require('./db');

async function insertDonor(donor) {
    await db.execute(`INSERT INTO donors (username,email,password,firstname,lastname,
        birthdate,gender,blood_group,last_donation_date,country,city,address,telephone,lat,lon)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [donor.username,donor.email,donor.password,donor.firstname,donor.lastname,
        donor.birthdate,donor.gender,donor.blood_group,donor.last_donation_date || null,
        donor.country,donor.city,donor.address,donor.telephone || null,donor.lat,donor.lon]);
}
async function insertHospital(hospital) {
    await db.execute(`INSERT INTO hospitals (username,email,password,hospital_name,telephone,
        country,city,address,webpage,lat,lon,approved) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
        [hospital.username,hospital.email,hospital.password,hospital.hospital_name,hospital.telephone || null,
        hospital.country,hospital.city,hospital.address,hospital.webpage || null,hospital.lat,hospital.lon,hospital.approved ?? false]);
}
module.exports = { insertDonor, insertHospital };
