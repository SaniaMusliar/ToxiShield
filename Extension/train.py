import pandas as pd
from datasets import Dataset
from transformers import AutoTokenizer, AutoModelForSequenceClassification, Trainer, TrainingArguments
import numpy as np
from sklearn.metrics import accuracy_score

df = pd.read_csv("../Dataset/final_finetune_dataset.csv")

df.columns = df.columns.str.strip().str.lower()

print(df.columns)

df = df[["text", "label"]]

df["label"] = df["label"].astype(int)

dataset = Dataset.from_pandas(df)

dataset = dataset.train_test_split(test_size=0.2)
train_dataset = dataset["train"]
test_dataset = dataset["test"]

MODEL_NAME = "textdetox/xlmr-large-toxicity-classifier"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)

def tokenize(example):
    return tokenizer(
        example["text"],
        truncation=True,
        padding="max_length",
        max_length=128  
    )

train_dataset = train_dataset.map(tokenize)
test_dataset = test_dataset.map(tokenize)

model = AutoModelForSequenceClassification.from_pretrained(MODEL_NAME, num_labels=2)

model.gradient_checkpointing_enable()  

def compute_metrics(eval_pred):
    logits, labels = eval_pred
    preds = np.argmax(logits, axis=1)
    return {"accuracy": accuracy_score(labels, preds)}

training_args = TrainingArguments(
    output_dir="./toxishield-model",

    num_train_epochs=1,
    per_device_train_batch_size=1,
    gradient_accumulation_steps=4,

    max_steps=20,

    logging_dir="./logs",
    logging_steps=1,          
    logging_strategy="steps", 

    save_steps=10,
    save_total_limit=1,

    fp16=False,
    dataloader_pin_memory=False,
    dataloader_num_workers=0
)

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    eval_dataset=test_dataset,
    compute_metrics=compute_metrics
)

print("Evaluating BEFORE training...")
metrics = trainer.evaluate()
print("Before Accuracy:", metrics["eval_accuracy"])

trainer.train()

print("Evaluating AFTER training...")
metrics = trainer.evaluate()
print("After Accuracy:", metrics["eval_accuracy"])

tokenizer.save_pretrained("./toxishield-model")