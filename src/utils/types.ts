export interface ProjectImage {
  id: string;
  url: string;
  width: number;
  height: number;
  tags: string[];
}

export interface ProjectData {
  projectName: string;
  imageData: ProjectImage[];
}