# ToxiShield

**AI-Powered Multilingual Cyberbullying Detection Browser Extension**

ToxiShield is an AI-powered browser extension that detects toxic comments on social media platforms in real time using a fine-tuned Transformer model. The extension automatically blurs harmful comments, displays toxicity scores and severity levels, and allows users to reveal or hide detected content. A local administrative dashboard is also provided for monitoring and managing detected comments.


# Problem Statement

Online social media platforms contain a significant amount of cyberbullying, hate speech, abusive language, and toxic comments that negatively impact users. Manual moderation is difficult due to the massive volume of user-generated content.

ToxiShield addresses this problem by automatically detecting toxic comments using Artificial Intelligence and reducing users' exposure to harmful content while still giving them complete control over what they choose to view.


# Features

* Real-time toxic comment detection
* AI-powered multilingual text classification
* Automatic blurring of toxic comments
* View / Hide toggle for blurred comments
* Toxicity percentage and severity level display
* Local admin dashboard for monitoring detected comments
* Export detected comments as CSV
* Support for multiple social media platforms

# Project Architecture

```text
                   Social Media Platform
                            │
                            ▼
                 Chrome Extension scans comments
                            │
                            ▼
          Hugging Face Prediction API (AI Model)
                            │
            ┌───────────────┴───────────────┐
            │                               │
            ▼                               ▼
    Blur toxic comment          Display toxicity score
            │
            ▼
(Optional)
Local Admin Dashboard
(Stores detected comments when running)


# Project Structure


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
│   ├── content.js
│   ├── manifest.json
│   └── train.py
│
├── .gitignore
├── LICENSE
└── README.md

# Tech Stack

## Frontend

* JavaScript
* HTML
* CSS
* Chrome Extension (Manifest V3)

## Backend

* Python
* Flask
* Flask-CORS
* SQLite

## Machine Learning

* PyTorch
* Hugging Face Transformers
* Fine-tuned Transformer Model

## Deployment

* Hugging Face Model Hub (Model Hosting)
* Hugging Face Spaces (Inference API)
* Local Flask Server (Admin Dashboard)

# AI Model & API

The trained model and inference API are hosted on Hugging Face.

Model Repository - https://huggingface.co/VishakhaST/toxishield_model

Inference API    - https://huggingface.co/spaces/VishakhaST/toxishield1

The browser extension communicates with the hosted Hugging Face API to perform real-time toxicity prediction.

# Requirements

* Python 3.10 or later
* Google Chrome
* Internet connection (required for Hugging Face inference)

# Installation

## Clone the Repository

git clone https://github.com/SaniaMusliar/ToxiShield.git

cd ToxiShield

## Create a Virtual Environment

### Windows

python -m venv venv

venv\Scripts\activate


### Linux / macOS


python3 -m venv venv

source venv/bin/activate

## Install Dependencies


cd Extension/admin

pip install -r requirements.txt


## Configure Environment Variables

Create a file named

.env

inside

Extension/admin

using the provided

.env.example

Example:


SECRET_KEY=your_secret_key
ADMIN_USER=admin
ADMIN_PASSWORD=your_password

## Create the Database

python create_db.py

## Start the Admin Dashboard

python admin_app.py

Open your browser and navigate to

http://127.0.0.1:5001

The dashboard is intended for local administrative use.

# Browser Extension Setup

1. Open Google Chrome.
2. Navigate to:

chrome://extensions/

3. Enable **Developer Mode**.
4. Click **Load unpacked**.
5. Select the **Extension** folder.

The extension is now ready to use.

# Hugging Face API

The browser extension sends detected comments to the hosted Hugging Face prediction API.

The API returns:

* Toxic / Neutral classification
* Toxicity percentage
* Toxicity severity level

If the local admin dashboard is running, detected comments are also stored for administrative review.

# Admin Dashboard

The admin dashboard is designed as a local administrative tool and is **not intended for public deployment**.

It provides:

* Dashboard statistics
* Toxic and neutral comment counts
* Comment filtering
* Delete comments
* Export comments as CSV
* Clear stored comments

When the dashboard is not running, the browser extension continues to perform toxicity detection normally using the Hugging Face API, but detected comments are not stored locally.

# Dataset

The dataset included in this repository was independently created and annotated by the project team for academic and research purposes.

To ensure consistency with established toxic language classification research, the annotation framework follows label definitions and taxonomy inspired by the Jigsaw Toxic Comment Classification challenge. However, the data samples, annotations, and toxicity scoring used in this project were independently created by the project team and are **not copied from or derived from the original Jigsaw dataset**.

A custom weighted scoring methodology was developed to assign toxicity levels and generate the final labels used for model training.

This dataset is intended solely for educational and research purposes as part of the ToxiShield project.

# Acknowledgements

This project was developed for academic purposes.

The annotation methodology and toxicity label taxonomy were informed by publicly available research and documentation, including the Jigsaw Toxic Comment Classification challenge, which served as a reference for defining toxicity categories.

No original Jigsaw dataset content is redistributed as part of this repository. All datasets, source code, and project-specific annotations included in this repository were independently created by the project team unless otherwise stated.

This project also makes use of the following open-source technologies:

* Hugging Face Transformers
* PyTorch
* Flask
* Chrome Extensions API

# Team

* Sania Musliar
* Vishakha Talele
* Navya Roshni
* Tanaya Deshmukh

# License

This project is licensed under the MIT License. See the `LICENSE` file for details.
