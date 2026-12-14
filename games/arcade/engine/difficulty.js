/* STEVOX Consulting Inc. All rights reserved. */
export const TIERS=[{name:"Analyst",mult:1,lanes:1,noise:0},{name:"Lead",mult:1.25,lanes:2,noise:2},{name:"Architect",mult:1.5,lanes:3,noise:4},{name:"Principal",mult:2,lanes:4,noise:7}];export const tierFor=(n,e=8)=>Math.min(3,3===e?[0,1,3][n]:Math.floor(n/2));export function monotonic(n){return n.every((e,t)=>0===t||e>n[t-1])}
