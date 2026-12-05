#!/usr/bin/env python3
"""
Verification of Caesar Cipher (Puzzle 1) and Vault Code (Puzzle 3)
"""

# PUZZLE 1: Caesar Cipher
print("=" * 70)
print("CAESAR CIPHER VERIFICATIE (Opdracht 1)")
print("=" * 70)

encrypted = "JD YHUGHU QDDU GH URGH NOXLV"
shift = 3  # Shift van 3 plaatsen vooruit bij versleuteling
expected = "GA VERDER NAAR DE RODE KLUIS"

def decrypt_caesar(text, shift):
    """Decrypt by shifting backwards"""
    result = []
    for char in text:
        if char.isalpha():
            start = ord('A') if char.isupper() else ord('a')
            shifted = (ord(char) - start - shift) % 26
            result.append(chr(start + shifted))
        else:
            result.append(char)
    return ''.join(result)

decrypted = decrypt_caesar(encrypted, shift)
decrypted_clean = decrypted.upper().replace(' ', '')
expected_clean = expected.upper().replace(' ', '')

print(f"\nVersleutelde boodschap: {encrypted}")
print(f"Shift: {shift} plaatsen terug")
print(f"Ontcijferde boodschap: {decrypted}")
print(f"Verwacht: {expected}")
print(f"\nMatches (na cleanup): {decrypted_clean == expected_clean}")

if decrypted_clean == expected_clean:
    print("[PASS] Caesar cipher is correct!")
else:
    print(f"[FAIL] Mismatch!")
    print(f"  Got:      {decrypted_clean}")
    print(f"  Expected: {expected_clean}")

# PUZZLE 3: Vault Code
print("\n" + "=" * 70)
print("KLUIS CODE VERIFICATIE (Opdracht 3)")
print("=" * 70)

solution = {
    'piet': {'time': '18:00', 'item': 'chocolade'},
    'noor': {'time': '18:30', 'item': 'boek'},
    'klaas': {'time': '19:00', 'item': 'mandarijn'},
    'mina': {'time': '19:30', 'item': 'speculaas'}
}

# Item codes
codes = {
    'chocolade': '2',
    'boek': '4',
    'mandarijn': '7',
    'speculaas': '9'
}

# Times in order
times_order = ['18:00', '18:30', '19:00', '19:30']

# Calculate vault code by sorting items by time
vault_code = ''
for time in times_order:
    for helper, data in solution.items():
        if data['time'] == time:
            vault_code += codes[data['item']]
            break

expected_code = '2479'

print(f"\nSolution (sorted by time):")
for time in times_order:
    for helper, data in solution.items():
        if data['time'] == time:
            item = data['item'].capitalize()
            code = codes[data['item']]
            print(f"  {time} - {item:12} - Code: {code}")

print(f"\nVault code (codes in order): {vault_code}")
print(f"Expected vault code: {expected_code}")
print(f"Matches: {vault_code == expected_code}")

if vault_code == expected_code:
    print("[PASS] Vault code is correct!")
else:
    print(f"[FAIL] Mismatch!")
    print(f"  Got:      {vault_code}")
    print(f"  Expected: {expected_code}")

print("\n" + "=" * 70)
