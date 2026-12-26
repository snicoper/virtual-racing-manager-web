import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'vrm-avatar-upload-form',
  imports: [MatDialogModule, MatIconModule, MatButtonModule, TranslatePipe],
  templateUrl: './avatar-upload-form-dialog.html',
  styleUrl: './avatar-upload-form-dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AvatarUploadFormDialog {}
