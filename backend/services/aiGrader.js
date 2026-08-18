// const axios = require('axios');
// const { GoogleGenerativeAI } = require('@google/generative-ai');
// const TestAttempt = require('../models/TestAttempt'); 
// const TestPaper = require('../models/TestPaper');     
// const { createNotification } = require('../utils/notificationHelper');

// const { awardBadges } = require('../utils/badgeEngine');

// const evaluateSubjectivePaper = async (attemptId) => {
//   try {
//     console.log(`🤖 Starting AI Evaluation for attempt: ${attemptId}`);

//     const attempt = await TestAttempt.findById(attemptId).populate({
//       path: 'testPaperId',
//       populate: { path: 'questions.questionId' }
//     });

//     if (!attempt || !attempt.uploadedFileUrl) {
//       console.log("❌ Attempt or uploaded file URL missing.");
//       return;
//     }
    
//     const paper = attempt.testPaperId;

//     // 1. Download the raw multi-page PDF directly from Cloudinary
//     const pdfResponse = await axios.get(attempt.uploadedFileUrl, { responseType: 'arraybuffer' });
//     const base64Pdf = Buffer.from(pdfResponse.data).toString("base64");

//     // 2. Build the Prompt
//     const prompt = `
//       You are an expert ${paper.subject} teacher evaluating a student's scanned handwritten answer sheet.
//       Max Marks for this test: ${paper.totalMarks}

//       QUESTIONS & OFFICIAL ANSWER KEY:
//       ${JSON.stringify(paper.questions.map(q => ({
//         id: q.questionId._id,                     
//         question: q.questionId.questionText,      
//         expectedAnswer: q.questionId.sampleAnswer,
//         marks: q.marksAllocated
//       })))}

//       Please read the attached multi-page PDF document. Evaluate the student's handwritten answers strictly based on the official answer key. 
//       Return ONLY a JSON object matching this exact structure:
//       {
//         "totalScoreSecured": <Number>,
//         "overallAiFeedback": "<A short, encouraging 2-sentence summary>",
//         "responses": [
//           {
//             "questionId": "<The matching question ID>",
//             "marksAwarded": <Number>,
//             "isCorrect": <Boolean>,
//             "aiFeedback": "<1 sentence explaining the grade>"
//           }
//         ]
//       }
//     `;

//     // 3. Initialize Gemini
//     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
//     const model = genAI.getGenerativeModel({ 
//       model: "gemini-3.5-flash", // 👈 Natively reads all pages of a PDF
//       generationConfig: { responseMimeType: "application/json" } 
//     });

//     // 4. Auto-Retry Loop (Max 3 Attempts)
//     const MAX_RETRIES = 3;
//     let gradingData = null;

//     for (let attemptNum = 1; attemptNum <= MAX_RETRIES; attemptNum++) {
//       try {
//         console.log(`🔄 Sending to AI (Attempt ${attemptNum}/${MAX_RETRIES})...`);
        
//         const result = await model.generateContent([
//           prompt,
//           {
//             inlineData: {
//               data: base64Pdf,
//               mimeType: "application/pdf"
//             }
//           }
//         ]);

//         // Safer JSON Extraction
//         let rawText = result.response.text();
//         const cleanJsonString = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
//         gradingData = JSON.parse(cleanJsonString);

//         // If JSON.parse succeeds, break out of the retry loop
//         break; 

//       } catch (error) {
//         console.error(`⚠️ Attempt ${attemptNum} failed:`, error.message);
        
//         // If this was the last attempt, throw the error to trigger evaluation_failed
//         if (attemptNum === MAX_RETRIES) {
//           throw new Error(`AI evaluation failed after ${MAX_RETRIES} attempts.`);
//         }
        
//         // Wait 2 seconds before retrying
//         console.log("⏳ Waiting 2 seconds before retrying...");
//         await new Promise(resolve => setTimeout(resolve, 2000));
//       }
//     }

//     // 🛡️ BACKEND SAFETY NET: Force isAttempted to true if marks were awarded or answer is correct
//     gradingData.responses = gradingData.responses.map(resp => ({
//       ...resp,
//       isAttempted: resp.marksAwarded > 0 || resp.isCorrect === true ? true : (resp.isAttempted || false)
//     }));
    
//     // 5. Update Database
//     attempt.scoreSecured = gradingData.totalScoreSecured;
//     attempt.responses = gradingData.responses;
//     attempt.overallAiFeedback = gradingData.overallAiFeedback;
//     attempt.status = 'evaluated'; 

//     // 👇 ADD THESE TWO LINES BEFORE attempt.save() 👇
//     const newlyEarnedBadges = await awardBadges(attempt.userId, attempt, paper);
//     attempt.earnedBadges = newlyEarnedBadges;
    
//     await attempt.save();
//     console.log(`✅ AI Evaluation complete! Score: ${attempt.scoreSecured}/${paper.totalMarks}`);

//     // 👇 ADD THIS TO SEND THE NOTIFICATION 👇
//     await createNotification(
//       attempt.userId,
//       'evaluation',
//       'AI Test Evaluated! 🤖',
//       `Your Subjective AI check for '${paper.title}' is complete. You can review your feedback on your Growth Tree page whenever you are ready!`
//     );
    
//   } catch (error) {
//     console.error("❌ AI Evaluation Failed:", error.message || error);
//     await TestAttempt.findByIdAndUpdate(attemptId, { status: 'evaluation_failed' });
//   }
// };

// module.exports = { evaluateSubjectivePaper };

const axios = require('axios');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const TestAttempt = require('../models/TestAttempt'); 
const TestPaper = require('../models/TestPaper');     
const { createNotification } = require('../utils/notificationHelper');
const { awardBadges } = require('../utils/badgeEngine');

const evaluateSubjectivePaper = async (attemptId) => {
  let paperTitle = "Subjective Test"; // Fallback title for error notifications
  let userId = null;

  try {
    console.log(`🤖 Starting AI Evaluation for attempt: ${attemptId}`);

    const attempt = await TestAttempt.findById(attemptId).populate({
      path: 'testPaperId',
      populate: { path: 'questions.questionId' }
    });

    if (!attempt || !attempt.uploadedFileUrl) {
      throw new Error("Attempt record or uploaded file URL is missing.");
    }
    
    const paper = attempt.testPaperId;
    paperTitle = paper.title || paperTitle;
    userId = attempt.userId;

    // 1. Download the raw multi-page PDF directly from Cloudinary
    const pdfResponse = await axios.get(attempt.uploadedFileUrl, { responseType: 'arraybuffer' });
    const base64Pdf = Buffer.from(pdfResponse.data).toString("base64");

    // 2. Build the Smarter Prompt (Now handles bad PDFs!)
    const prompt = `
      You are an expert ${paper.subject} teacher evaluating a student's scanned handwritten answer sheet.
      Max Marks for this test: ${paper.totalMarks}

      QUESTIONS & OFFICIAL ANSWER KEY:
      ${JSON.stringify(paper.questions.map(q => ({
        id: q.questionId._id,                    
        question: q.questionId.questionText,      
        expectedAnswer: q.questionId.sampleAnswer,
        marks: q.marksAllocated
      })))}

      INSTRUCTIONS:
      1. First, check if the document is readable, relevant to the subject, and contains handwritten or typed answers.
      2. If the document is blank, completely blurry, heavily cut off, or is a random image (e.g., a selfie, a meme, or a blank page), set "evaluationSuccessful" to false and provide a clear "failureReason" explaining why you cannot grade it.
      3. If the document is readable, set "evaluationSuccessful" to true and evaluate the answers strictly based on the official answer key.

      Return ONLY a JSON object matching this exact structure:
      {
        "evaluationSuccessful": <Boolean>,
        "failureReason": "<If evaluationSuccessful is false, explain why (e.g., 'The image is too blurry to read', 'No handwritten answers were detected'). If true, leave empty>",
        "totalScoreSecured": <Number>,
        "overallAiFeedback": "<A short, encouraging 2-sentence summary>",
        "responses": [
          {
            "questionId": "<The matching question ID>",
            "marksAwarded": <Number>,
            "isCorrect": <Boolean>,
            "aiFeedback": "<1 sentence explaining the grade>"
          }
        ]
      }
    `;

    // 3. Initialize Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3.5-flash", 
      generationConfig: { responseMimeType: "application/json" } 
    });

    // 4. Auto-Retry Loop (Max 3 Attempts)
    const MAX_RETRIES = 3;
    let gradingData = null;

    for (let attemptNum = 1; attemptNum <= MAX_RETRIES; attemptNum++) {
      try {
        console.log(`🔄 Sending to AI (Attempt ${attemptNum}/${MAX_RETRIES})...`);
        
        const result = await model.generateContent([
          prompt,
          {
            inlineData: {
              data: base64Pdf,
              mimeType: "application/pdf"
            }
          }
        ]);

        // Safer JSON Extraction
        let rawText = result.response.text();
        const cleanJsonString = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
        gradingData = JSON.parse(cleanJsonString);

        // 🚨 NEW CHECK: Did the AI reject the PDF?
        if (gradingData.evaluationSuccessful === false) {
           // Throwing an error here automatically sends it to the catch block!
           throw new Error(gradingData.failureReason || "The uploaded document was unreadable or not a valid test paper.");
        }

        // If JSON.parse succeeds and evaluationSuccessful is true, break out of the loop
        break; 

      } catch (error) {
        console.error(`⚠️ Attempt ${attemptNum} failed:`, error.message);
        
        // If the AI specifically rejected it, DO NOT retry. Just fail immediately.
        if (gradingData && gradingData.evaluationSuccessful === false) {
           throw error; 
        }

        // If this was a network/parsing error and it's the last attempt, throw it.
        if (attemptNum === MAX_RETRIES) {
          throw new Error(`AI evaluation failed after ${MAX_RETRIES} attempts. Technical error.`);
        }
        
        console.log("⏳ Waiting 2 seconds before retrying...");
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    // 🛡️ BACKEND SAFETY NET
    gradingData.responses = (gradingData.responses || []).map(resp => ({
      ...resp,
      isAttempted: resp.marksAwarded > 0 || resp.isCorrect === true ? true : (resp.isAttempted || false)
    }));
    
    // 5. Update Database for Success
    attempt.scoreSecured = gradingData.totalScoreSecured || 0;
    attempt.responses = gradingData.responses;
    attempt.overallAiFeedback = gradingData.overallAiFeedback;
    attempt.status = 'evaluated'; 
    attempt.failureReason = ""; // Clear any previous errors

    const newlyEarnedBadges = await awardBadges(attempt.userId, attempt, paper);
    attempt.earnedBadges = newlyEarnedBadges;
    
    await attempt.save();
    console.log(`✅ AI Evaluation complete! Score: ${attempt.scoreSecured}/${paper.totalMarks}`);

    await createNotification(
      attempt.userId,
      'evaluation',
      'AI Test Evaluated! 🤖',
      `Your Subjective AI check for '${paper.title}' is complete. You can review your feedback on your Growth Tree page whenever you are ready!`
    );
    
  } catch (error) {
    console.error("❌ AI Evaluation Failed:", error.message || error);
    
    // Extract the specific message to show the user
    const finalErrorMessage = error.message || "An unexpected error occurred during grading.";

    // Update the database to reflect the failure and save the specific reason
    await TestAttempt.findByIdAndUpdate(attemptId, { 
      status: 'evaluation_failed',
      failureReason: finalErrorMessage // 👈 Saves the exact reason to the database
    });

    // Notify the user exactly WHY it failed
    if (userId) {
      await createNotification(
        userId,
        'alert',
        'Evaluation Failed ⚠️',
        `We could not evaluate your paper for '${paperTitle}'. Reason: ${finalErrorMessage}`
      );
    }
  }
};

module.exports = { evaluateSubjectivePaper };