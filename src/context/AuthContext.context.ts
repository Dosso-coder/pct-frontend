/**
 * AuthContext.context.ts — Création du contexte React pour l'authentification
 *
 * Ce fichier crée le "canal de communication" React qui permet de partager
 * les données d'authentification entre tous les composants de l'application.
 *
 * Le contexte est créé UNE SEULE FOIS ici, puis :
 * - AuthProvider (AuthContext.tsx) FOURNIT les données dans ce canal
 * - useAuth (useAuth.ts) LIT les données depuis ce canal
 *
 * La valeur initiale est `undefined` car le contexte est vide avant qu'un
 * AuthProvider l'enveloppe. C'est pourquoi useAuth vérifie cette valeur
 * et lance une erreur si le composant est utilisé hors du Provider.
 */
import { createContext } from "react";
import type { AuthContextType } from "./AuthContext.types";

/**
 * Création du contexte React.
 * undefined = valeur par défaut quand aucun AuthProvider n'est présent.
 */
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
