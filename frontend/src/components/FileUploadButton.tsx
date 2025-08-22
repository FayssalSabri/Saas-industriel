import React, { useState } from 'react';
import { Upload, CheckCircle } from 'lucide-react';

const FileUploadButton: React.FC = () => {
  const [fileName, setFileName] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setIsUploading(true);
      // Simulation d'upload
      setTimeout(() => setIsUploading(false), 2000);
      console.log('Fichier sélectionné :', file.name);
    }
  };

  return (
    <div className="flex items-center space-x-4">
      <label 
        htmlFor="file-upload" 
        className="cursor-pointer bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
      >
        <Upload size={20} />
        <span>Importer données capteurs</span>
      </label>
      <input 
        id="file-upload" 
        type="file" 
        accept=".csv,.xlsx,.json" 
        onChange={handleFileChange} 
        className="hidden" 
      />
      {fileName && (
        <div className="flex items-center space-x-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
          <CheckCircle size={16} className="text-green-600" />
          <span className="text-sm text-green-700">
            {isUploading ? 'Upload en cours...' : fileName}
          </span>
        </div>
      )}
    </div>
  );
};

export default FileUploadButton;