
import { useState } from "react";

function checkBalance(balance, amount) {
  return new Promise((resolve, reject) => {
    if (balance >= amount) {
      resolve(balance);
    } else {
      reject("Insufficient funds");
    }
  });
}

function deductAmount(balance, amount) {
  return new Promise((resolve, reject) => {
    if (Math.random() > 0.1) {
      resolve(balance - amount);
    } else {
      reject("Deduction failed");
    }
  });
}

function confirmTransaction() {
  return new Promise((resolve, reject) => {
    if (Math.random() > 0.05) {
      resolve("Transaction complete");
    } else {
      reject("Transaction confirmation failed");
    }
  });
}

function transferMoney(balance, amount) {
  return checkBalance(balance, amount)
    .then(bal => deductAmount(bal, amount))
    .then(() => confirmTransaction());
}

export default function Home() {
  const [result, setResult] = useState("");
  const [balance, setBalance] = useState(100);
  const [amount, setAmount] = useState(50);
  const [loading, setLoading] = useState(false);

  const handleTransfer = () => {
    setLoading(true);
    transferMoney(balance, amount)
      .then(res => {
        setResult(res);
        setBalance(balance - amount);
      })
      .catch(err => setResult(err))
      .finally(() => setLoading(false));
  };

  return (
    <div className="bank-bg">
      <h1 className="bank-title">🏦 Cute Bank Simulator</h1>
      <div className="bank-card">
        <div className="bank-balance">
          <span role="img" aria-label="money">💰</span> Balance: <b>${balance}</b>
        </div>
        <div className="bank-inputs">
          <label>
            Transfer Amount:
            <input
              type="number"
              min="1"
              max={balance}
              value={amount}
              onChange={e => setAmount(Number(e.target.value))}
              className="bank-input"
            />
          </label>
        </div>
        <button
          className="bank-btn"
          onClick={handleTransfer}
          disabled={loading || amount < 1 || amount > balance}
        >
          {loading ? "Processing..." : `Transfer $${amount}`}
        </button>
        <div className="bank-result">
          {result && (
            <span className={result === "Transaction complete" ? "bank-success" : "bank-error"}>
              {result === "Transaction complete" ? "✅ " : "❌ "}{result}
            </span>
          )}
        </div>
      </div>
      <footer className="bank-footer">Made with ❤️ for your savings!</footer>
    </div>
  );
}
