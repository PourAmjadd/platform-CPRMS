-- Store each doctor's profile photo with the doctor record.
-- The API validates the data URL format and enforces a 2 MB upload limit.
ALTER TABLE doctors
    ADD COLUMN profile_photo_data LONGTEXT NULL AFTER contact_no;
