import random

def generate_pick3():
    # Generate 3 random digits between 0 and 9
    num1 = random.randint(0, 9)
    num2 = random.randint(0, 9)
    num3 = random.randint(0, 9)
    
    # Generate a few sets for options
    set1 = [random.randint(0, 9) for _ in range(3)]
    set2 = [random.randint(0, 9) for _ in range(3)]
    set3 = [random.randint(0, 9) for _ in range(3)]
    
    print("随机生成的排列三号码推荐：")
    print(f"推荐一: {set1[0]} {set1[1]} {set1[2]}")
    print(f"推荐二: {set2[0]} {set2[1]} {set2[2]}")
    print(f"推荐三: {set3[0]} {set3[1]} {set3[2]}")

if __name__ == "__main__":
    generate_pick3()
