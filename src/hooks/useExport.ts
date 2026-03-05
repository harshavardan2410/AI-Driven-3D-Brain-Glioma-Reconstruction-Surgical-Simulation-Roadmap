'use client';

import { useState, useCallback, useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { EXPORT_CONFIG } from '@/lib/constants';

export function useExportPNG() {
  const [isExporting, setIsExporting] = useState(false);

  const exportToPNG = useCallback(async (elementId: string, filename = 'brain-tumor-pipeline.png') => {
    setIsExporting(true);
    
    try {
      const element = document.getElementById(elementId);
      if (!element) {
        throw new Error(`Element with id "${elementId}" not found`);
      }

      const canvas = await html2canvas(element, {
        scale: EXPORT_CONFIG.png.scale,
        backgroundColor: EXPORT_CONFIG.png.backgroundColor,
        useCORS: true,
        logging: false,
        allowTaint: true
      });

      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL('image/png');
      link.click();

      return true;
    } catch (error) {
      console.error('PNG export failed:', error);
      return false;
    } finally {
      setIsExporting(false);
    }
  }, []);

  return { exportToPNG, isExporting };
}

export function useExportPDF() {
  const [isExporting, setIsExporting] = useState(false);

  const exportToPDF = useCallback(async (elementId: string, filename = 'brain-tumor-pipeline.pdf') => {
    setIsExporting(true);
    
    try {
      const element = document.getElementById(elementId);
      if (!element) {
        throw new Error(`Element with id "${elementId}" not found`);
      }

      const canvas = await html2canvas(element, {
        scale: EXPORT_CONFIG.png.scale,
        backgroundColor: EXPORT_CONFIG.png.backgroundColor,
        useCORS: true,
        logging: false,
        allowTaint: true
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: EXPORT_CONFIG.pdf.orientation,
        unit: 'mm',
        format: EXPORT_CONFIG.pdf.format
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const margin = EXPORT_CONFIG.pdf.margin;
      
      const imgWidth = pdfWidth - (margin * 2);
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      // Center the image
      const x = margin;
      const y = (pdfHeight - imgHeight) / 2;

      pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
      pdf.save(filename);

      return true;
    } catch (error) {
      console.error('PDF export failed:', error);
      return false;
    } finally {
      setIsExporting(false);
    }
  }, []);

  return { exportToPDF, isExporting };
}

export function useExportVideo() {
  const [isRecording, setIsRecording] = useState(false);
  const [progress, setProgress] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async (canvasElement?: HTMLCanvasElement) => {
    setIsRecording(true);
    setProgress(0);
    chunksRef.current = [];

    try {
      // Get canvas stream (from Three.js or create screen capture)
      let stream: MediaStream;
      
      if (canvasElement) {
        stream = canvasElement.captureStream(EXPORT_CONFIG.video.frameRate);
      } else {
        // Fallback to screen capture
        stream = await navigator.mediaDevices.getDisplayMedia({
          video: { frameRate: EXPORT_CONFIG.video.frameRate }
        });
      }

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: EXPORT_CONFIG.video.mimeType
      });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: EXPORT_CONFIG.video.mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'brain-tumor-pipeline.webm';
        link.click();
        URL.revokeObjectURL(url);
        
        setIsRecording(false);
        setProgress(100);
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start(100); // Capture every 100ms

      // Auto-stop after duration
      setTimeout(() => {
        stopRecording();
      }, EXPORT_CONFIG.video.duration);

    } catch (error) {
      console.error('Recording failed:', error);
      setIsRecording(false);
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
  }, []);

  const updateProgress = useCallback((value: number) => {
    setProgress(value);
  }, []);

  return {
    startRecording,
    stopRecording,
    updateProgress,
    isRecording,
    progress
  };
}

export { useExportPNG as default };
