
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Timer, ArrowLeft, ArrowRight, Flag } from 'lucide-react';

const AssessmentInterface = () => {
  const { skillId } = useParams();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = React.useState(11);
  const totalQuestions = 30;
  const [selectedOption, setSelectedOption] = React.useState<number | null>(null);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center bg-white px-6 py-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-700 font-bold uppercase">
            {skillId?.substring(0, 2)}
          </div>
          <div>
            <h1 className="font-bold text-slate-800 capitalize">{skillId} Assessment</h1>
            <p className="text-xs text-slate-400">Section 2: Practical Implementation</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-rose-600 font-bold font-mono text-lg">
          <Timer size={20} />
          <span>24:32</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex justify-between items-center">
          <span className="text-sm font-bold text-slate-500 uppercase">Question {currentQuestion + 1} of {totalQuestions}</span>
          <div className="flex-1 max-w-xs mx-8">
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}></div>
            </div>
          </div>
          <button className="text-slate-400 hover:text-rose-500 transition-colors">
            <Flag size={18} />
          </button>
        </div>

        <div className="p-10 space-y-8">
          <h2 className="text-xl font-medium text-slate-800 leading-relaxed">
            Which MongoDB method is used to insert multiple documents into a collection efficiently in a single operation?
          </h2>

          <div className="space-y-3">
            {[
              "insertOne()",
              "insertMany()",
              "addDocuments()",
              "pushMany()"
            ].map((option, idx) => (
              <button 
                key={idx}
                onClick={() => setSelectedOption(idx)}
                className={`w-full text-left p-5 rounded-xl border-2 transition-all flex items-center justify-between group ${
                  selectedOption === idx 
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                  : 'border-slate-100 hover:border-slate-200 text-slate-600'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors ${
                    selectedOption === idx ? 'border-indigo-600' : 'border-slate-200'
                  }`}>
                    {selectedOption === idx && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>}
                  </div>
                  <span className="font-medium">{option}</span>
                </div>
                <span className="text-[10px] font-bold text-slate-300 group-hover:text-slate-400">OPTION {String.fromCharCode(65 + idx)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-50 p-6 flex justify-between items-center">
          <button className="flex items-center px-6 py-2.5 text-slate-500 font-bold hover:text-slate-800 transition-colors">
            <ArrowLeft size={18} className="mr-2" /> Previous
          </button>
          <div className="flex space-x-3">
            <button className="px-6 py-2.5 text-indigo-600 font-bold hover:bg-white rounded-xl transition-all">Skip</button>
            <button 
              onClick={() => navigate('/skills')}
              className="flex items-center px-8 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
            >
              Next <ArrowRight size={18} className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentInterface;
