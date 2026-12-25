import { useFireproof } from 'use-fireproof';
import { useProfileStore } from '../store/useProfileStore';
import { GenerateProfilesDialog } from './GenerateProfilesDialog';
import { ImageList } from './ImageList';
import { ProfileDialog } from './ProfileDialog';
import { SettingsPanel } from './SettingsPanel';
import { ThemeToggle } from './ThemeToggle';
import 'cropperjs/dist/cropper.css';

export default function ImageCropper() {

  const { useLiveQuery } = useFireproof("image-cropper");
  
  const showProfileDialog = useProfileStore(state => state.showProfileDialog);
  const showPromptDialog = useProfileStore(state => state.showPromptDialog);
  
  const { docs: cropProfiles = [] } = useLiveQuery("type", { 
    key: "crop-profile", 
    descending: true 
  }) || { docs: [] };

  return (
    <div className="min-h-screen bg-gray-50 transition-colors dark:bg-gray-950">
      {showProfileDialog && <ProfileDialog profiles={cropProfiles} />}

      {showPromptDialog && <GenerateProfilesDialog />}

      <div className="relative z-10 p-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="bg-primary text-primary-foreground dark:bg-gray-900 dark:text-gray-100 rounded-lg border border-primary dark:border-gray-700 p-6 mb-6 shadow-lg relative">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h1 className="text-4xl font-black mb-0">Image Cropper</h1>
              </div>
              <ThemeToggle />
            </div>
          </div>
          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1">
              <SettingsPanel profiles={cropProfiles} />
            </div>
            <div className="md:col-span-3">
              <ImageList profiles={cropProfiles} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
