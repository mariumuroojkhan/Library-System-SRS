# Software Requirements Specification (SRS)
## Online Library System

**Version:** 1.0  
**Project:** Library System  
**Project Key:** LIB  
**Status:** Baseline Draft  

---

## 1. Introduction

### 1.1 Purpose
The purpose of this document is to describe the functional and non-functional requirements of the Online Library System.

### 1.2 Scope
The Online Library System will help students and staff search for books, borrow and return books, reserve books, and receive notifications. Librarians will manage catalogue records and book transactions.

### 1.3 Users
- Students and registered members
- Librarians
- Library Director
- System Administrator

## 2. Functional Requirements

### REQ-001: Member Registration
The system shall allow a visitor to register as a member using name, member ID and email.

**Acceptance Criteria:** A duplicate member ID is rejected; a confirmation email is sent.

**Priority:** Must

### REQ-002: Member Login
The system shall allow a registered member to log in with email and password.

**Acceptance Criteria:** After 3 failed attempts the account is locked for 15 minutes.

**Priority:** Must

### REQ-003: Catalogue Search
The system shall allow a member to search the catalogue by title, author or ISBN.

**Acceptance Criteria:** A partial title returns matching books; no match shows "No results found".

**Priority:** Must

### REQ-004: Borrow Books
The system shall allow a registered member to borrow up to 5 books at a time.

**Acceptance Criteria:** A 6th borrow is refused with a message.

**Priority:** Must

### REQ-005: Return Books
The system shall allow a librarian to record the return of a book and mark it available.

**Acceptance Criteria:** After return, the book shows as Available in search.

**Priority:** Must

### REQ-006: Loan Period
The system shall set a loan period of 14 days and display the due date.

**Acceptance Criteria:** Due date = borrow date + 14 days and is shown on the borrow confirmation.

**Priority:** Must

### REQ-007: Late Fine
The system shall charge a fine of Rs. 20 per day for each day a book is overdue beyond a 3-day grace period.

**Acceptance Criteria:** Fine = Rs. 20 × (days late − 3), minimum 0. A book 5 days late costs Rs. 40.

**Priority:** Should

### REQ-008: Due-Date Reminder
The system shall email a reminder to the member 2 days before the due date.

**Acceptance Criteria:** Email is sent 48 hours before the due date.

**Priority:** Should

### REQ-009: Book Reservation
The system shall allow a member to reserve a book that is currently on loan.

**Acceptance Criteria:** Member is notified when the book is returned; reservation is held for 2 days.

**Priority:** Should

### REQ-010: Catalogue Management
The system shall allow a librarian to add, edit and remove catalogue records.

**Acceptance Criteria:** A new record appears in search results immediately after saving.

**Priority:** Must

### REQ-012: Book Suggestions
The system shall suggest up to 5 books based on a member's borrowing history.

**Acceptance Criteria:** Suggestions exclude books the member already borrowed.

**Priority:** Could

## 3. Non-Functional Requirements

### REQ-011: Search Performance
The system shall display search results within 3 seconds for 95% of queries on a catalogue of up to 50,000 records.

**Acceptance Criteria:** A load test shows the 95th percentile response time is 3 seconds or less.

**Priority:** Should

## 4. Deferred Requirement

### REQ-013: Native Mobile Application
The system shall provide a native mobile app.

**Acceptance Criteria:** Not applicable: deferred to a later release.

**Priority:** Won't (this release)

## 5. Assumptions and Constraints

- Users must have a registered account to borrow books.
- Only librarians can manage catalogue records and record book returns.
- The system requires an internet connection.
- The first release will focus on the web-based system.

## 6. Version History

| Version | Description |
|---|---|
| 1.0 | Initial SRS baseline |
