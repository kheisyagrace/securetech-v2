-- Migration: Add tags column to publications table
-- Run this in your MySQL client

ALTER TABLE publications
  ADD COLUMN tags JSON DEFAULT NULL COMMENT 'Array of topic tags, e.g. ["honeypot","firewall"]';