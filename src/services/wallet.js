import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from '@solana/web3.js'

const SOLANA_RPC_URL = 'https://api.mainnet-beta.solana.com'
const connection = new Connection(SOLANA_RPC_URL, 'confirmed')

// Check if Phantom is installed
export const isPhantomInstalled = () => {
  return window.solana && window.solana.isPhantom
}

// Connect to Phantom wallet
export const connectPhantom = async () => {
  try {
    if (!isPhantomInstalled()) {
      throw new Error('Phantom wallet is not installed. Please install it from https://phantom.app')
    }

    const resp = await window.solana.connect()
    return {
      publicKey: resp.publicKey.toString(),
      connected: true
    }
  } catch (err) {
    console.error('Error connecting to Phantom:', err)
    throw err
  }
}

// Disconnect from Phantom
export const disconnectPhantom = async () => {
  try {
    if (window.solana && window.solana.isConnected) {
      await window.solana.disconnect()
    }
    return { connected: false }
  } catch (err) {
    console.error('Error disconnecting from Phantom:', err)
    throw err
  }
}

// Get wallet balance
export const getWalletBalance = async (publicKeyString) => {
  try {
    const publicKey = new PublicKey(publicKeyString)
    const balance = await connection.getBalance(publicKey)
    return balance / LAMPORTS_PER_SOL // Convert lamports to SOL
  } catch (err) {
    console.error('Error getting wallet balance:', err)
    throw err
  }
}

// Send SOL transaction
export const sendSol = async (toAddress, amount) => {
  try {
    if (!window.solana || !window.solana.isConnected) {
      throw new Error('Wallet not connected')
    }

    const fromPubkey = window.solana.publicKey
    const toPubkey = new PublicKey(toAddress)
    const lamports = amount * LAMPORTS_PER_SOL

    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey,
        toPubkey,
        lamports,
      })
    )

    const { blockhash } = await connection.getRecentBlockhash()
    transaction.recentBlockhash = blockhash
    transaction.feePayer = fromPubkey

    const signed = await window.solana.signAndSendTransaction(transaction)
    await connection.confirmTransaction(signed.signature)

    return {
      success: true,
      signature: signed.signature,
      transaction
    }
  } catch (err) {
    console.error('Error sending SOL:', err)
    throw err
  }
}

// Get transaction history
export const getTransactionHistory = async (publicKeyString, limit = 10) => {
  try {
    const publicKey = new PublicKey(publicKeyString)
    const signatures = await connection.getSignaturesForAddress(publicKey, { limit })
    
    const transactions = await Promise.all(
      signatures.map(async (sig) => {
        const tx = await connection.getTransaction(sig.signature, {
          maxSupportedTransactionVersion: 0
        })
        return {
          signature: sig.signature,
          blockTime: sig.blockTime,
          slot: sig.slot,
          err: sig.err,
          transaction: tx
        }
      })
    )

    return transactions
  } catch (err) {
    console.error('Error getting transaction history:', err)
    throw err
  }
}

// Check if wallet is connected
export const isWalletConnected = () => {
  return window.solana && window.solana.isConnected
}

// Get current wallet address
export const getWalletAddress = () => {
  if (window.solana && window.solana.isConnected && window.solana.publicKey) {
    return window.solana.publicKey.toString()
  }
  return null
}

