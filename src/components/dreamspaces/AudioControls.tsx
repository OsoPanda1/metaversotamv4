import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Mic, Radio, Settings } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface AudioControlsProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  spaceId: string;
}

const AudioControls = ({ enabled, onToggle, spaceId }: AudioControlsProps) => {
  const [volume, setVolume] = useState([70]);
  const [micEnabled, setMicEnabled] = useState(false);
  const [spatialAudio, setSpatialAudio] = useState(true);
  const [binaural, setBinaural] = useState(true);

  return (
    <Card className="glass-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
            {enabled ? (
              <Volume2 className="h-6 w-6 text-primary" />
            ) : (
              <VolumeX className="h-6 w-6 text-muted-foreground" />
            )}
          </div>
          <div>
            <h3 className="font-semibold">Controles de Audio</h3>
            <p className="text-sm text-muted-foreground">
              {enabled ? 'Audio activo' : 'Audio desactivado'}
            </p>
          </div>
        </div>
        <Switch checked={enabled} onCheckedChange={onToggle} />
      </div>

      {enabled && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-6"
        >
          {/* Volume Control */}
          <div className="space-y-2">
            <Label>Volumen Principal</Label>
            <div className="flex items-center gap-4">
              <VolumeX className="h-4 w-4 text-muted-foreground" />
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={100}
                step={1}
                className="flex-1"
              />
              <Volume2 className="h-4 w-4 text-primary" />
              <span className="w-12 text-right text-sm font-medium">{volume}%</span>
            </div>
          </div>

          {/* Audio Features */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Radio className="h-5 w-5 text-primary" />
                <div>
                  <Label>Audio Espacial 8D</Label>
                  <p className="text-xs text-muted-foreground">Sonido posicional inmersivo</p>
                </div>
              </div>
              <Switch checked={spatialAudio} onCheckedChange={setSpatialAudio} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Settings className="h-5 w-5 text-primary" />
                <div>
                  <Label>Binaural Processing</Label>
                  <p className="text-xs text-muted-foreground">Procesamiento HRTF avanzado</p>
                </div>
              </div>
              <Switch checked={binaural} onCheckedChange={setBinaural} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mic className="h-5 w-5 text-primary" />
                <div>
                  <Label>Micrófono</Label>
                  <p className="text-xs text-muted-foreground">Comunicación en tiempo real</p>
                </div>
              </div>
              <Switch checked={micEnabled} onCheckedChange={setMicEnabled} />
            </div>
          </div>

          {/* Audio Status */}
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              <span className="text-sm font-semibold">Estado del Audio</span>
            </div>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>• Codec: Opus 48kHz Stereo</p>
              <p>• Latencia: ~20ms (Ultra-baja)</p>
              <p>• Protocolo: WebRTC + WebAudio API</p>
              <p>• Calidad: {spatialAudio ? 'Spatial 8D' : 'Stereo'}</p>
            </div>
          </div>
        </motion.div>
      )}
    </Card>
  );
};

export default AudioControls;
