// models/Transaction.js

const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  title: {
    type: String,
     required: true,  // obligatoire 
  },

  amount: {
    type: Number,
    required: true,
     min: 1   // strictement positif
  },

  type : {
    type: String,
    required : true,
    enum : ["income", "expense"]
  },

  category: {
    type: String,
    required: function (){
     return this.type ==="expense";   // string obligatoire si expense
    }
  },

  date: {
    type: Date,
    required: true   //obligatoire 
  },

  createdAt:{
    type: Date,
   default: Date.now   // automatique
  }

}); 

// Création du modèle Mongoose 'Transaction' basé sur TransactionSchema
// et permet d'effectuer des opérations CRUD (Créer, Lire, Mettre à jour, Supprimer) sur les catégories

const Transaction = mongoose.model('Transaction', TransactionSchema);

module.exports = Transaction;