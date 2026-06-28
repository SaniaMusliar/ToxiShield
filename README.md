# ToxiShield

**AI-Powered Multilingual Cyberbullying Detection Browser Extension**

ToxiShield is an AI-powered browser extension designed to detect toxic comments on social media platforms in real time using a fine-tuned Transformer model. The extension automatically blurs harmful comments, displays their toxicity score and severity level, and allows users to reveal or hide the content when needed. An integrated admin dashboard enables administrators to monitor and manage detected comments.



## Problem Statement

Online social media platforms often contain cyberbullying, hate speech, abusive language, and toxic comments that negatively impact users. Manual moderation is difficult due to the large volume of content.

ToxiShield addresses this problem by automatically detecting toxic comments using an AI model and reducing users' exposure to harmful content while still giving them control over what they choose to view.


## Features

* Real-time toxic comment detection
* AI-powered multilingual text classification
* Automatic blurring of toxic comments
* View/Hide toggle for detected comments
* Toxicity percentage and severity level display
* Admin dashboard for monitoring detected comments
* Export comments as CSV
* Support for multiple social media platforms



## Project Architecture


                   Social Media Platform
                            │
                            ▼
                 Chrome Extension scans comments
                            │
                            ▼
          Hugging Face Prediction API (AI Model)
                            │
           ┌────────────────┴───────────────┐
           │                                │
           ▼                                ▼
   Blur toxic comment              Store prediction
   Show toxicity score             in Admin Dashboard


## Project Structure

TOXISHIELD/

│
├── Dataset/
│
├── Extension/
│   ├── admin/
│   │   ├── admin_app.py
│   │   ├── create_db.py
│   │   ├── templates/
│   │   ├── requirements.txt
│   │   ├── .env.example
│   │   └── ...
│   │
│   ├── toxishield-model/
│   ├── toxishield1/
│   ├── content.js
│   ├── manifest.json
│   └── train.py
│
├── .gitignore
├── LICENSE
└── README.md


## Tech Stack

### Frontend

* JavaScript
* HTML
* CSS
* Chrome Extension (Manifest V3)

### Backend

* Python
* Flask
* Flask-CORS
* SQLite

### Machine Learning

* PyTorch
* Hugging Face Transformers
* Fine-tuned Transformer Model

### Hosting

* Hugging Face Model Hub
* Hugging Face Spaces
* Render (Admin Dashboard)

## AI Model & API

The trained model and inference API are hosted on Hugging Face.

Model Repository - https://huggingface.co/VishakhaST/toxishield_model

Inference API    - https://huggingface.co/spaces/VishakhaST/toxishield1

The browser extension communicates with the hosted API for real-time toxicity prediction.

## Installation

### Clone the Repository


git clone https://github.com/<your-username>/ToxiShield.git
cd ToxiShield


### Create a Virtual Environment

**Windows**


python -m venv venv
venv\Scripts\activate

**Linux / macOS**


python3 -m venv venv
source venv/bin/activate


### Install Dependencies

pip install -r requirements.txt

### Configure Environment Variables

Create a `.env` file inside `Extension/admin`.

Example:

SECRET_KEY=your_secret_key
ADMIN_USER=admin
ADMIN_PASSWORD=your_password


### Create the Database


python create_db.py


### Run the Admin Dashboard


python admin_app.py

Open:

http://127.0.0.1:5001




## Browser Extension

1. Open Chrome.
2. Navigate to `chrome://extensions/`.
3. Enable **Developer Mode**.
4. Click **Load unpacked**.
5. Select the `Extension` folder.


## Hugging Face API

The toxicity prediction model is hosted on Hugging Face Spaces.

The browser extension sends detected comments to the prediction API and receives:

* Toxic / Neutral classification
* Toxicity percentage
* Toxicity level (Low / Medium / High)

## Admin Dashboard

The dashboard provides:

* Total detected comments
* Toxic and neutral comment statistics
* Filter comments
* Delete comments
* Export comments as CSV
* Clear stored comments


## License

This project is licensed under the MIT License.
