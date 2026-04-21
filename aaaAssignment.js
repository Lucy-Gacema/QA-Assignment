// 1. Greeting fallback
function greet(name){
    return name|| "Guest";
}
test ('returns Guest when name is empty',()=>{
    // Arrange 
    const name = "";
    //Act
    const result = greet(name);
    // Assert
    expected(result).toBe("Guest");
});

//2. Boolean toggle

function toggle(value){
    return !value;
}
test('toggles boolean value',()=>{
    //Arrange
    const input = true;
    //Act
    const result = toggle(value);
    //Assert
    expect(result).toBe(false);
});

// 3. Add item to array

function addItem(arr, item){
    arr.push(item);
    return arr;
}
test ('adds items to array',()=>{
    //Arrange
    const arr=[1,2,3,4.5];
    const item = 10;
    //Act
    const result = addItem(arr,item);
    //Assert
    expected(result).toEqual([1,2,3,4,5,10])
});

// 4. Remove item from array

function removeItem(arr, item){
    return arr.filter(i=>i !==item);
}
test('removes item from array',()=>{
    //Arrange
    const arr = [1,2,3,4,5,6];
    //Act 
    const result =removeItem(arr,3);
    //Assert
    expected(result).toEqual([1,2,4,5,6]);
});

// 5. Check password length

function isValidPassword(password){
    return password.length >=6;
}
test ('returns true for valid password length',()=>{
    //Arrange
    const password = "Lucy123455";
    // Act
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(true);
});


//Stage 3: 
//  1.
 // a. Positive cases

 function isValidPassword(password){
    return password.length >=6;
 }
 test ('returns true for passwords with 6 or more characters',()=>{
    //Arrange
    const password = "Gacema123";
    //Act 
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(true);
 });
  

  // b. Negative case

  function isValidPassword(password){
    return password.length >=6;
 }
 test ('returns false for passwords with less than 6 characters',()=>{
     //Arrange
    const password = "L123";
    //Act 
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(false);
 });

 // c. Edge cases

 function isValidPassword(password){
    return password.length >=6;
 }
 test ('returns false for passwords with Empty String',()=>{
     //Arrange
    const password = "";
    //Act 
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(false);
 });


 // d Edge Cases

 function isValidPassword(password){
    return password.length >=6;
 }
 test ('returns true for passwords with special characters length 6 or more',()=>{
     //Arrange
    const password = "!@$£*#@";
    //Act 
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(true);
 });


 // e. Boundary Case

 function isValidPassword(password){
    return password.length >=6;
 }
 test ('returns true for passwords with 6 characters with spaces',()=>{
     //Arrange
    const password = "1 2 3 ";
    //Act 
    const result = isValidPassword(password);
    //Assert
    expect(result).toBe(true);
 });
 
 // 2.
 // a. Positive Case

 function containsWord(sentence,word){
    return sentence.include(word);
 }
 test('Should return true when the word exists',()=>{
    //Arrange
    const sentence = "Quality Assurance";
    const word = "Quality";
    //Act
    const result = containsWord(sentence,word);
    //Assert
    expect(result).toBe(true);
 });

 // b. Negative Case

 function containsWord(sentence,word){
    return sentence.include(word);
 }
 test('Should return false when the word does not exist',()=>{
    //Arrange
    const sentence = "Quality Assurance";
    const word = "World";
    //Act
    const result = containsWord(sentence,word);
    //Assert
    expect(result).toBe(false);
 });

 
 // c. Boundary Case

 function containsWord(sentence,word){
    return sentence.include(word);
 }
 test('Should return false when the word exists but in different case',()=>{
    //Arrange
    const sentence = "Quality Assurance";
    const word = "quality";
    //Act
    const result = containsWord(sentence,word);
    //Assert
    expect(result).toBe(false);
 });

 // d. Edge Case

 function containsWord(sentence,word){
    return sentence.include(word);
 }
 test('Should return true when the word is an empty string',()=>{
    //Arrange
    const sentence = "Quality Assurance";
    const word = " ";
    //Act
    const result = containsWord(sentence,word);
    //Assert
    expect(result).toBe(true);
 });

 // e. Edge Case

 function containsWord(sentence,word){
    return sentence.include(word);
 }
 test('Should return true when searching for a special character',()=>{
    //Arrange
    const sentence = "Quality, Assurance";
    const word = ",";
    //Act
    const result = containsWord(sentence,word);
    //Assert
    expect(result).toBe(true);
 });

 // 3. 
 // a. Positive case
  
 function addItem(arr, item){
    arr.push(item);
    return arr;
 }

 test('add item to existing array values',()=>{
    //Arrange
    const arr = [1,2,3];
    const item = 5;
    //Act
    const result = addItem(arr, item);
    //Assert
    expect(result).toEqual([1,2,3,5]);
 });

 // b. Negative case
  
 function addItem(arr, item){
    arr.push(item);
    return arr;
 }

 test('add item to non-array',()=>{
    //Arrange
    const arr = {};
    const item = 1;
    //Act
    const result = addItem(arr, item);
    //Assert
    expect(result).toEqual(error);
 });

 // c. Edge case
  
 function addItem(arr, item){
    arr.push(item);
    return arr;
 }

 test('add array to existing array values',()=>{
    //Arrange
    const arr = [1,2,3];
    const item = [6,8,9];
    //Act
    const result = addItem(arr, item);
    //Assert
    expect(result).toEqual([1,2,3,6,8,9]);
 });

 // d. Edge case
  
 function addItem(arr, item){
    arr.push(item);
    return arr;
 }

 test('add item to an empty array ',()=>{
    //Arrange
    const arr = [];
    const item = 5;
    //Act
    const result = addItem(arr, item);
    //Assert
    expect(result).toEqual([5]);
 });

 // e. Boundary case
  
 function addItem(arr, item){
    arr.push(item);
    return arr;
 }

 test('add empty array to existing array values',()=>{
    //Arrange
    const arr = [1,2,3];
    const item = [];
    //Act
    const result = addItem(arr, item);
    //Assert
    expect(result).toEqual([1,2,3,[]]);
 });