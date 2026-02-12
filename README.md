CampusChain – Decentralized Student Finance Platform (Algorand)
## Overview

CampusChain is a decentralized finance application built on Algorand blockchain that enables students to:

Split expenses transparently

Create and manage fundraisers

Use smart contracts for secure fund handling

Interact through a simple HTML/CSS + MEARN-based frontend

Ensure trust using blockchain logic

This project addresses real campus financial use cases like shared rent, event ticketing, and fundraising while minimizing centralized control.

## Problem Statement

Students and campus communities rely heavily on centralized financial platforms that:

Lack transparency

Charge unnecessary fees

Provide limited control

Have no trustless verification system

CampusChain solves this by leveraging:

Algorand Smart Contracts (PyTeal)

Blockchain-based payment logic

Transparent tracking of funds

Decentralized execution

## Architecture

Frontend (HTML/CSS + React structure) -> Node + Express Backend -> MongoDB (Expense & Fundraiser Data) -> Algorand Smart Contracts (PyTeal)

## Implemented Features
1. Expense Split System

Users can:

Create an expense

Add member wallet addresses

Store total amount

Track individual payments

Mark expense as complete once fully paid

## Key Files:

frontend/src/pages/ExpenseSplit.js

backend/routes/expense.js

backend/models/Expense.js

smart_contracts/expense_split.py

2. Fundraiser System

Users can:

Create fundraiser with goal amount

Set deadline

Track raised amount

Release funds if goal achieved

Enable refunds if goal not reached

Key Files:

frontend/src/pages/Fundraiser.js

backend/routes/fundraiser.js

backend/models/Fundraiser.js

smart_contracts/fundraiser.py

3. Backend API (Node + Express)

Implemented:

REST API routes for expense & fundraiser

MongoDB models for persistence

Structured routing

Key Files:

backend/server.js

backend/routes/

backend/models/

4. Smart Contracts (Algorand – PyTeal)

Implemented:

Expense Contract:

Store total amount

Store member addresses

Track payments

Mark complete when fully paid

Fundraiser Contract:

Store goal amount

Store deadline

Release funds if goal reached

Enable refund if deadline passes without goal

Key Files:

smart_contracts/expense_split.py

smart_contracts/fundraiser.py

## What Is Currently Functional

✔ Expense creation logic
✔ Fundraiser creation logic
✔ Backend API integration
✔ Smart contract logic written in PyTeal
✔ Basic UI for both modules
✔ Clear modular project structure

## eatures In Progress / Future Improvements

These are planned but not fully implemented:

🔐 Algorand Testnet deployment integration

🪙 Wallet connection (Pera / MyAlgo)

💳 Real on-chain transaction execution

🧠 ML-based fraud detection system

🗳 DAO voting for campus fund approvals

📊 Analytics dashboard for transparency

🎟 Event ticket NFT minting

## Files Judges Should Review

To understand core logic, please review:

Smart Contracts (Core Logic)
smart_contracts/expense_split.py
smart_contracts/fundraiser.py

Backend Logic
backend/routes/expense.js
backend/routes/fundraiser.js

Data Models
backend/models/Expense.js
backend/models/Fundraiser.js

Frontend Pages
frontend/src/pages/ExpenseSplit.js
frontend/src/pages/Fundraiser.js


These files contain the primary business logic and decentralized financial flow.

## Tech Stack

Frontend: HTML, CSS, React structure

Backend: Node.js, Express

Database: MongoDB

Blockchain: Algorand

Smart Contracts: PyTeal