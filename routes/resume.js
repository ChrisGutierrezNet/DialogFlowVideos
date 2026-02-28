var express = require('express');
var router = express.Router();

var resumeData = {
  name: "Robert Aparri",
  title: "Software Developer",
  summary: "Experienced software developer with a passion for building web applications and creating educational content.",
  skills: ["JavaScript", "Node.js", "Express", "DialogFlow", "Google Cloud", "React", "Python"],
  experience: [
    {
      role: "Software Developer",
      company: "Tech Solutions Inc.",
      duration: "2016 - Present",
      description: "Developing web applications and cloud-based solutions."
    },
    {
      role: "Junior Developer",
      company: "Web Agency Co.",
      duration: "2014 - 2016",
      description: "Built responsive websites and RESTful APIs."
    }
  ],
  education: {
    degree: "B.S. in Computer Science",
    school: "State University",
    year: "2014"
  },
  contact: {
    email: "robert@example.com",
    youtube: "https://www.youtube.com/c/RobertAparri"
  }
};

router.post('/', function(req, res, next) {
  var intent = req.body.queryResult.intent.displayName;
  var textResponse = '';

  switch (intent) {
    case 'resume-skills':
      textResponse = `My key skills include: ${resumeData.skills.join(', ')}.`;
      break;
    case 'resume-experience':
      var expList = resumeData.experience.map(function(exp) {
        return `${exp.role} at ${exp.company} (${exp.duration})`;
      }).join('; ');
      textResponse = `Here is my experience: ${expList}.`;
      break;
    case 'resume-education':
      textResponse = `I have a ${resumeData.education.degree} from ${resumeData.education.school}, graduated in ${resumeData.education.year}.`;
      break;
    case 'resume-contact':
      textResponse = `You can reach me at ${resumeData.contact.email} or check out my YouTube channel at ${resumeData.contact.youtube}.`;
      break;
    case 'resume-summary':
      textResponse = `${resumeData.name} - ${resumeData.title}. ${resumeData.summary}`;
      break;
    default:
      textResponse = `${resumeData.name} - ${resumeData.title}. ${resumeData.summary} Ask me about my skills, experience, education, or contact info.`;
      break;
  }

  res.send(createTextResponse(textResponse));
});

function createTextResponse(textResponse) {
  var response = {
    "fulfillmentText": textResponse,
    "fulfillmentMessages": [
      {
        "text": {
          "text": [
            textResponse
          ]
        }
      }
    ],
    "source": "resume-webhook",
    "payload": {
      "google": {
        "expectUserResponse": true,
        "richResponse": {
          "items": [
            {
              "simpleResponse": {
                "textToSpeech": textResponse
              }
            }
          ]
        }
      },
      "facebook": {
        "text": textResponse
      },
      "slack": {
        "text": textResponse
      }
    }
  };
  return response;
}

module.exports = router;
