import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UploadFile } from "@/api/integrations";
import { Volume2, Upload, Play, Pause, Check } from "lucide-react";
import { motion } from "framer-motion";

const PRESET_SOUNDS = [
    { value: "default", label: "Default", description: "System notification sound" },
    { value: "bell", label: "Bell", description: "Classic bell chime" },
    { value: "chime", label: "Chime", description: "Gentle wind chime" },
    { value: "ding", label: "Ding", description: "Simple ding sound" },
    { value: "notification", label: "Notification", description: "Standard notification tone" },
    { value: "success", label: "Success", description: "Achievement sound" },
    { value: "alert", label: "Alert", description: "Attention-grabbing alert" }
];

export default function SoundSelector({ selectedSound, customSoundUrl, onSoundChange, onCustomSoundChange }) {
    const [isUploading, setIsUploading] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentlyPlaying, setCurrentlyPlaying] = useState(null);
    const audioRef = useRef(null);
    const fileInputRef = useRef(null);

    const handleSoundSelect = (soundValue) => {
        onSoundChange(soundValue);
        if (soundValue !== 'custom') {
            onCustomSoundChange('');
        }
    };

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        // Check if file is audio
        if (!file.type.startsWith('audio/')) {
            alert('Please select an audio file');
            return;
        }

        setIsUploading(true);
        try {
            const { file_url } = await UploadFile({ file });
            onCustomSoundChange(file_url);
            onSoundChange('custom');
        } catch (error) {
            console.error('Error uploading audio file:', error);
            alert('Error uploading file. Please try again.');
        } finally {
            setIsUploading(false);
        }
    };

    const playSound = (soundType, soundUrl = null) => {
        // Stop currently playing sound
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }

        if (currentlyPlaying === soundType) {
            setIsPlaying(false);
            setCurrentlyPlaying(null);
            return;
        }

        setIsPlaying(true);
        setCurrentlyPlaying(soundType);

        if (soundType === 'custom' && soundUrl) {
            // Play custom sound
            audioRef.current = new Audio(soundUrl);
        } else {
            // For preset sounds, we'll create a simple beep or use Web Audio API
            // This is a simplified version - in production, you'd have actual sound files
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            // Different frequencies for different sounds
            const frequencies = {
                default: 800,
                bell: 1000,
                chime: 600,
                ding: 1200,
                notification: 900,
                success: 523,
                alert: 1500
            };
            
            oscillator.frequency.setValueAtTime(frequencies[soundType] || 800, audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.5);
            
            setTimeout(() => {
                setIsPlaying(false);
                setCurrentlyPlaying(null);
            }, 500);
            
            return;
        }

        if (audioRef.current) {
            audioRef.current.onended = () => {
                setIsPlaying(false);
                setCurrentlyPlaying(null);
            };
            
            audioRef.current.onerror = () => {
                setIsPlaying(false);
                setCurrentlyPlaying(null);
                alert('Error playing audio file');
            };

            audioRef.current.play().catch(error => {
                console.error('Error playing audio:', error);
                setIsPlaying(false);
                setCurrentlyPlaying(null);
            });
        }
    };

    return (
        <Card className="shadow-lg bg-gradient-to-br from-indigo-50 to-purple-50 border-0">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl text-indigo-700">
                    <Volume2 className="w-6 h-6" />
                    Notification Sound
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Preset Sounds */}
                <div>
                    <Label className="text-base font-semibold text-gray-700 mb-3 block">
                        Choose a preset sound
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {PRESET_SOUNDS.map((sound) => (
                            <motion.div
                                key={sound.value}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`relative overflow-hidden rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                                    selectedSound === sound.value && selectedSound !== 'custom'
                                        ? 'border-indigo-500 bg-indigo-50'
                                        : 'border-gray-200 bg-white hover:border-indigo-300'
                                }`}
                                onClick={() => handleSoundSelect(sound.value)}
                            >
                                <div className="p-4 flex items-center justify-between">
                                    <div className="flex-1">
                                        <h4 className="font-medium text-gray-900">{sound.label}</h4>
                                        <p className="text-sm text-gray-500">{sound.description}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon"
                                            className="w-8 h-8"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                playSound(sound.value);
                                            }}
                                        >
                                            {currentlyPlaying === sound.value && isPlaying ? (
                                                <Pause className="w-4 h-4" />
                                            ) : (
                                                <Play className="w-4 h-4" />
                                            )}
                                        </Button>
                                        {selectedSound === sound.value && selectedSound !== 'custom' && (
                                            <Check className="w-5 h-5 text-indigo-600" />
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Custom Sound Upload */}
                <div className="border-t border-gray-200 pt-6">
                    <Label className="text-base font-semibold text-gray-700 mb-3 block">
                        Or upload your own sound
                    </Label>
                    
                    <div className={`border-2 border-dashed rounded-lg p-6 transition-all duration-200 ${
                        selectedSound === 'custom'
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-gray-300 hover:border-indigo-400'
                    }`}>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="audio/*"
                            onChange={handleFileUpload}
                            className="hidden"
                        />
                        
                        {customSoundUrl ? (
                            <div className="text-center">
                                <div className="flex items-center justify-center gap-4 mb-4">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                        <Check className="w-6 h-6 text-green-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">Custom sound uploaded!</p>
                                        <p className="text-sm text-gray-500">Your personalized notification is ready</p>
                                    </div>
                                </div>
                                
                                <div className="flex items-center justify-center gap-3">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => playSound('custom', customSoundUrl)}
                                        className="flex items-center gap-2"
                                    >
                                        {currentlyPlaying === 'custom' && isPlaying ? (
                                            <>
                                                <Pause className="w-4 h-4" />
                                                Stop
                                            </>
                                        ) : (
                                            <>
                                                <Play className="w-4 h-4" />
                                                Test Sound
                                            </>
                                        )}
                                    </Button>
                                    
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="flex items-center gap-2"
                                    >
                                        <Upload className="w-4 h-4" />
                                        Change
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center">
                                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Upload className="w-6 h-6 text-indigo-600" />
                                </div>
                                <h3 className="font-medium text-gray-900 mb-2">Upload Custom Sound</h3>
                                <p className="text-sm text-gray-500 mb-4">
                                    Choose any music or audio clip as your notification sound
                                </p>
                                <Button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={isUploading}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white"
                                >
                                    {isUploading ? (
                                        <>
                                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white mr-2"></div>
                                            Uploading...
                                        </>
                                    ) : (
                                        <>
                                            <Upload className="w-4 h-4 mr-2" />
                                            Choose Audio File
                                        </>
                                    )}
                                </Button>
                                <p className="text-xs text-gray-400 mt-2">
                                    Supports MP3, WAV, OGG and other audio formats
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sound Preview Info */}
                {selectedSound && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-green-50 border border-green-200 rounded-lg p-4"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                <Check className="w-4 h-4 text-green-600" />
                            </div>
                            <div>
                                <p className="font-medium text-green-800">
                                    Sound Selected: {
                                        selectedSound === 'custom' 
                                            ? 'Custom Audio' 
                                            : PRESET_SOUNDS.find(s => s.value === selectedSound)?.label
                                    }
                                </p>
                                <p className="text-sm text-green-600">
                                    This sound will play when you receive task reminders
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </CardContent>
        </Card>
    );
}