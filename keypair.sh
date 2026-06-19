#!/bin/bash
# Genera el par de llaves RSA en formato PKCS#8

# Llave privada en formato PKCS#8 (2048 bits)
openssl genpkey -algorithm RSA -out private.pem -pkeyopt rsa_keygen_bits:2048

# Llave pública derivada de la privada
openssl rsa -pubout -in private.pem -out public.pem

echo "Par de llaves generado exitosamente:"
echo "  Llave privada : private.pem"
echo "  Llave pública : public.pem"
