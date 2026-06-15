-- Migration: Add date column to publications table
-- Run this in your MySQL/MariaDB client (e.g. phpMyAdmin on Plesk)

ALTER TABLE publications
  ADD COLUMN date DATE DEFAULT NULL AFTER publication_type;
