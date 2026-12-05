#!/usr/bin/env python3
"""
Exhaustive verification of the Sinterklaas Escape Room Puzzle 2
Tests all possible combinations to ensure exactly one valid solution
"""

from itertools import permutations

helpers = ['piet', 'noor', 'klaas', 'mina']
times = ['18:00', '18:30', '19:00', '19:30']
items = ['chocolade', 'boek', 'mandarijn', 'speculaas']

def get_time_value(time_str):
    times_map = {'18:00': 1, '18:30': 2, '19:00': 3, '19:30': 4}
    return times_map[time_str]

def validate_solution(assignment):
    """Check all clues against the assignment"""
    # Speler A clues
    # 1. Piet bracht zijn levering als eerste
    if assignment['piet']['time'] != '18:00':
        return False
    
    # 2. Noor bracht het boek
    if assignment['noor']['item'] != 'boek':
        return False
    
    # 3. Klaas bracht de mandarijn
    if assignment['klaas']['item'] != 'mandarijn':
        return False
    
    # Speler B clues
    # 1. Mina bracht haar levering om 19:30
    if assignment['mina']['time'] != '19:30':
        return False
    
    # 2. De chocolade werd vroeger geleverd dan het boek
    chocolade_time = None
    boek_time = None
    for helper, data in assignment.items():
        if data['item'] == 'chocolade':
            chocolade_time = get_time_value(data['time'])
        if data['item'] == 'boek':
            boek_time = get_time_value(data['time'])
    
    if chocolade_time >= boek_time:
        return False
    
    # 3. Noor bracht haar levering vroeger dan Klaas
    if get_time_value(assignment['noor']['time']) >= get_time_value(assignment['klaas']['time']):
        return False
    
    return True

# Brute force: try all combinations
valid_count = 0
valid_solutions = []
total_combinations = 0

for time_perm in permutations(times):
    for item_perm in permutations(items):
        total_combinations += 1
        assignment = {
            'piet': {'time': time_perm[0], 'item': item_perm[0]},
            'noor': {'time': time_perm[1], 'item': item_perm[1]},
            'klaas': {'time': time_perm[2], 'item': item_perm[2]},
            'mina': {'time': time_perm[3], 'item': item_perm[3]}
        }
        
        if validate_solution(assignment):
            valid_count += 1
            valid_solutions.append(assignment)

print("=" * 70)
print("LOGISCHE PUZZEL VERIFICATIE (Opdracht 2: De Hulppieten)")
print("=" * 70)
print(f"\nTotaal mogelijke combinaties getest: {total_combinations}")
print(f"Geldige oplossingen gevonden: {valid_count}\n")

if valid_count == 1:
    print("[PERFECT] Exact een oplossing gevonden!\n")
    solution = valid_solutions[0]
    print("De enige geldige oplossing:")
    for helper in helpers:
        print(f"  {helper.capitalize():8} {solution[helper]['time']} - {solution[helper]['item'].capitalize()}")
    
    # Verify this matches the expected solution
    expected = {
        'piet': {'time': '18:00', 'item': 'chocolade'},
        'noor': {'time': '18:30', 'item': 'boek'},
        'klaas': {'time': '19:00', 'item': 'mandarijn'},
        'mina': {'time': '19:30', 'item': 'speculaas'}
    }
    
    if solution == expected:
        print("\n[PASS] Solution matches expected output!")
    else:
        print("\n[FAIL] Solution differs from expected!")
        print("Expected:", expected)
        
elif valid_count == 0:
    print("[FAIL] Geen geldige oplossingen gevonden!")
else:
    print(f"[FAIL] Meerdere oplossingen gevonden ({valid_count})!")
    print("\nAll valid solutions:")
    for i, sol in enumerate(valid_solutions, 1):
        print(f"\n  Oplossing {i}:")
        for helper in helpers:
            print(f"    {helper.capitalize()}: {sol[helper]['time']} - {sol[helper]['item'].capitalize()}")

print("\n" + "=" * 70)
