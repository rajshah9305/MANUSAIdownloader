import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { Download, FileArchive, Smartphone, Cloud, CheckCircle, AlertCircle, Info } from 'lucide-react'
import './App.css'

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState(new Set())

  const steps = [
    {
      id: 0,
      title: "Open Manus AI iOS App",
      description: "Launch the Manus AI application on your iOS device",
      icon: <Smartphone className="w-5 h-5" />,
      instructions: [
        "Locate the Manus AI app on your iOS device",
        "Tap to open the application",
        "Ensure you're logged into your account"
      ]
    },
    {
      id: 1,
      title: "Navigate to Your Task",
      description: "Find the task or project containing the files you want to download",
      icon: <FileArchive className="w-5 h-5" />,
      instructions: [
        "Browse your task history or current projects",
        "Select the specific task containing generated files",
        "Review the files that have been created by Manus AI"
      ]
    },
    {
      id: 2,
      title: "Request File Archive",
      description: "Ask Manus AI to create a zip archive of all generated files",
      icon: <Download className="w-5 h-5" />,
      instructions: [
        "Type or speak: 'Create a zip file of all generated files for this task'",
        "Alternatively, try: 'Export all my output files as a zip archive'",
        "Wait for Manus AI to process and create the archive"
      ]
    },
    {
      id: 3,
      title: "Export to Cloud Storage",
      description: "Save the zip file to your preferred cloud storage service",
      icon: <Cloud className="w-5 h-5" />,
      instructions: [
        "When the zip file is ready, tap the share/export button",
        "Choose your preferred cloud storage (iCloud Drive, Dropbox, Google Drive)",
        "Alternatively, save to the iOS Files app",
        "Confirm the upload is complete"
      ]
    },
    {
      id: 4,
      title: "Access on Computer",
      description: "Download and extract the files on your computer",
      icon: <CheckCircle className="w-5 h-5" />,
      instructions: [
        "Open your cloud storage service on your computer",
        "Locate and download the zip file",
        "Extract the contents to your desired folder",
        "Review all the generated files from Manus AI"
      ]
    }
  ]

  const markStepComplete = (stepId) => {
    setCompletedSteps(prev => new Set([...prev, stepId]))
    if (stepId < steps.length - 1) {
      setCurrentStep(stepId + 1)
    }
  }

  const resetProgress = () => {
    setCurrentStep(0)
    setCompletedSteps(new Set())
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <FileArchive className="w-12 h-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Manus AI File Downloader
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A comprehensive guide to download all generated files from your Manus AI iOS app
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Info className="w-5 h-5 mr-2" />
              Progress Overview
            </CardTitle>
            <CardDescription>
              Follow these steps to export all your generated files from Manus AI
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {steps.map((step) => (
                <Badge 
                  key={step.id}
                  variant={completedSteps.has(step.id) ? "default" : currentStep === step.id ? "secondary" : "outline"}
                  className="flex items-center gap-1"
                >
                  {step.icon}
                  Step {step.id + 1}
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Button onClick={resetProgress} variant="outline" size="sm">
                Reset Progress
              </Button>
              <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                {completedSteps.size} of {steps.length} steps completed
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Step Cards */}
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
          {steps.map((step) => (
            <Card 
              key={step.id}
              className={`transition-all duration-300 ${
                currentStep === step.id 
                  ? 'ring-2 ring-blue-500 shadow-lg' 
                  : completedSteps.has(step.id)
                  ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                  : 'opacity-75'
              }`}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    {step.icon}
                    <span className="ml-2">Step {step.id + 1}</span>
                  </div>
                  {completedSteps.has(step.id) && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                </CardTitle>
                <CardDescription className="font-medium">
                  {step.title}
                </CardDescription>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {step.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {step.instructions.map((instruction, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {instruction}
                      </p>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
                <Button 
                  onClick={() => markStepComplete(step.id)}
                  disabled={completedSteps.has(step.id)}
                  className="w-full"
                  variant={completedSteps.has(step.id) ? "outline" : "default"}
                >
                  {completedSteps.has(step.id) ? "Completed" : "Mark as Complete"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Important Notes */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center text-amber-600">
              <AlertCircle className="w-5 h-5 mr-2" />
              Important Notes & Limitations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
              <h4 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">
                iOS Sandbox Limitations
              </h4>
              <p className="text-sm text-amber-700 dark:text-amber-300">
                Due to iOS security restrictions, this tool cannot directly access files from the Manus AI app. 
                The process requires manual interaction with the iOS app to export files.
              </p>
            </div>
            
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                File Completeness
              </h4>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                The completeness of exported files depends on Manus AI's implementation. 
                Some files may not be included in the zip archive if they're not designed to be exportable.
              </p>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
                Alternative Methods
              </h4>
              <p className="text-sm text-green-700 dark:text-green-300">
                If the zip method doesn't work, try using the individual file sharing options within the Manus AI app, 
                or check if there's an "Export" or "Download" button in the app's interface.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            This tool provides guidance for exporting files from Manus AI iOS app. 
            For technical support, visit the official Manus AI documentation.
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
