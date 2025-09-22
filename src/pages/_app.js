"use client";
import "../styles/globals.css";
import { useState } from "react";

export default function Home() {
  const [balance, setBalance] = useState(1000); // initial balance
  const [amount, setAmount] = useState(0);
  const [message, setMessage] = useState("");

  // --- Simulation functions ---
  const checkBalance = (balance, amount) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (balance >= amount) {
          resolve("Balance check passed ✅");
        } else {
          reject("Insufficient funds ❌");
        }
      }, 1000);
    });
  };

  const deductAmount = (balance, amount) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (amount > 0) {
          const newBalance = balance - amount;
          resolve({ msg: `Deducted ₱${amount}. Remaining: ₱${newBalance}`, newBalance });
        } else {
          reject("Invalid deduction ❌");
        }
      }, 1000);
    });
  };

  const confirmTransaction = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // 90% chance success
        if (Math.random() > 0.1) {
          resolve("Transaction complete 🎉");
        } else {
          reject("Transaction failed during confirmation ❌");
        }
      }, 1000);
    });
  };

  // --- Run the transaction ---
  const handleTransaction = async () => {
    setMessage("Processing transaction...");

    try {
      const step1 = await checkBalance(balance, amount);
      setMessage(step1);

      const step2 = await deductAmount(balance, amount);
      setMessage(prev => prev + "\n" + step2.msg);

      const step3 = await confirmTransaction();
      setMessage(prev => prev + "\n" + step3);

      // ✅ Update balance only if everything succeeded
      setBalance(step2.newBalance);

    } catch (error) {
      setMessage(prev => prev + "\n" + error);
    }
  };

  // --- Reset balance ---
  const resetBalance = () => {
    setBalance(500);
    setMessage("Balance reset to ₱500 🔄");
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">💰 Bank Transaction Simulator</h1>

      {/* Display Current Balance */}
      <div className="mb-6 text-lg font-semibold">
        Current Balance: <span className="text-green-600">₱{balance}</span>
      </div>

      {/* Amount Input */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Amount to Transfer (₱):</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="p-2 border rounded w-64"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleTransaction}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Start Transaction
        </button>

        <button
          onClick={resetBalance}
          className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
        >
          Reset Balance
        </button>
      </div>

      {/* Messages */}
      <pre className="mt-6 p-4 bg-white rounded-lg shadow-md w-full max-w-md whitespace-pre-wrap">
        {message}
      </pre>
    </main>
  );
}
