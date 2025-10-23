
//import all the require modules
const fs = require('fs');
const csv = require('csv-parser');
const lodash = require('lodash');

//write try catch to hanlde the exceptions

//More userdefined methods can be written if required to write the logical stuff

//return the callback with appropriate data where ever require in all the methods

//This method will read the file it takes two parameters first the fileName 
//and second the callback
const readFileContents = (fileName, cb) => {
  try {
    const results = [];
    fs.createReadStream(fileName)
      .on('error', (err) => {
        cb("Encountered error while reading file contents..!", null);
      })
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', () => {
        cb(null, results);
      });
  } catch (error) {
    cb("Encountered error while reading file contents..!", null);
  }
}

//This method will sortDataonprice it will take two parameters one is fileContent
//second the callback
const sortDataOnPrice = (fileContents, cb) => {
  //use lodash.sortBy()
  try {
    const sortedData = lodash.sortBy(fileContents, (item) => {
      return parseInt(item.retail_price);
    });
    
    // Write the sorted data to file
    writeSortedDataToFile('sortedPrice.txt', sortedData, (err) => {
      if (err) {
        cb(err, null);
      } else {
        cb(null, sortedData);
      }
    });
  } catch (error) {
    cb(error, null);
  }
}

//This method will sortDataonRating 
const sortDataOnRating = (fileContents, cb) => {
  //use map where ever required 
  try {
    // Map products and set 'No rating available' to 0
    const mappedData = fileContents.map(item => {
      const product = {...item};
      if (product.product_rating === 'No rating available') {
        product.product_rating = '0';
      }
      return product;
    });
    
    //use lodash sortBy() and compact() if required
    // Filter out products with rating 0
    const filteredData = lodash.compact(mappedData.filter(item => item.product_rating !== '0'));
    
    // Sort by rating
    const sortedData = lodash.sortBy(filteredData, (item) => {
      return parseInt(item.product_rating);
    });
    
    //use lodash.reverse() if required
    const reversedData = lodash.reverse(sortedData);
    
    // Write the sorted data to file
    writeSortedDataToFile('sortedOnRating.txt', reversedData, (err) => {
      if (err) {
        cb(err, null);
      } else {
        cb(null, reversedData);
      }
    });
  } catch (error) {
    cb(error, null);
  }
}

//This method will write the sortedData in the output file
const writeSortedDataToFile = (outputFileName, sortedData, cb) => {
  try {
    // Convert the sorted data to a formatted string
    let outputContent = '';
    sortedData.forEach(item => {
      outputContent += `${item.pid},${item.product_name},${item.brand},${item.product_url},${item.retail_price},${item.product_rating}\n`;
    });
    
    // Write to file
    fs.writeFile(outputFileName, outputContent, (err) => {
      if (err) {
        cb(err);
      } else {
        cb(null);
      }
    });
  } catch (error) {
    cb(error);
  }
}

module.exports = {
    readFileContents,
    sortDataOnPrice,
    sortDataOnRating,
    writeSortedDataToFile
}