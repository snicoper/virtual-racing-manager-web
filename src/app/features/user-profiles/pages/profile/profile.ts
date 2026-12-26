import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { SiteUrls } from '../../../../core/navigation/site-urls';
import { CurrentProfileStateService } from '../../../../core/states/current-profile/current-profile-state.service';
import { BreadcrumbItem } from '../../../../layout/breadcrumb/breadcrumb-item.model';
import { PageHeader } from '../../../../layout/page-header/page-header';
import { PageLayout } from '../../../../layout/page-layout/page-layout';
import { CountryFlagPipe } from '../../../../shared/pipes/country-flag.pipe';
import { DateTimeFormatPipe } from '../../../../shared/pipes/date-time-format.pipe';
import { AvatarUploadFormDialog } from '../../components/avatar-upload-form-dialog/avatar-upload-form-dialog';

@Component({
  selector: 'vrm-profile',
  imports: [
    RouterLink,
    MatIcon,
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    TranslatePipe,
    PageLayout,
    PageHeader,
    DateTimeFormatPipe,
    CountryFlagPipe,
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Profile {
  private readonly authService = inject(AuthService);
  private readonly currentProfileStateService = inject(CurrentProfileStateService);
  private readonly dialog = inject(MatDialog);

  protected readonly currentUser = this.authService.state.user;
  protected readonly currentProfile = this.currentProfileStateService.state.profile;
  protected readonly hasProfile = this.currentProfileStateService.state.hasProfile;

  protected loading = false;
  protected readonly siteUrls = SiteUrls;
  protected readonly breadcrumbItems = this.buildBreadcrumbItems();

  protected openAvatarUploadFormDialog(): void {
    this.dialog.open(AvatarUploadFormDialog, {
      width: '420px',
      autoFocus: false,
      position: {
        top: '18%',
      },
    });
  }

  private buildBreadcrumbItems(): BreadcrumbItem[] {
    return [
      {
        label: 'userProfiles.profile.title',
        icon: 'person',
      },
    ];
  }
}
