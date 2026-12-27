import { Mail } from "lucide-react"
import { usePortfolio } from "@/i18n"
import { WhatsAppIcon } from "@/components/icons/SocialIcons"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type ContactDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ContactDialog({ open, onOpenChange }: ContactDialogProps) {
  const { site, ui } = usePortfolio()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" showCloseButton>
        <DialogHeader className="items-center text-center sm:items-center sm:text-center">
          <div className="mx-auto mb-2 flex size-14 items-center justify-center rounded-full bg-primary/10">
            <Mail className="size-7 text-primary" />
          </div>
          <DialogTitle className="text-xl">{ui.getInTouch}</DialogTitle>
          <DialogDescription className="text-base">{ui.contactIntro}</DialogDescription>
        </DialogHeader>

        <div className="grid gap-3">
          <Button
            nativeButton={false}
            size="lg"
            className="w-full"
            render={
              <a href={site.social.whatsapp} target="_blank" rel="noopener noreferrer" />
            }
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </Button>
          <Button
            nativeButton={false}
            variant="outline"
            size="lg"
            className="w-full"
            render={<a href={`mailto:${site.email}`} />}
          >
            <Mail className="size-4" />
            {ui.sendEmail}
          </Button>
        </div>

        <DialogFooter className="sm:justify-center">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {ui.close}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
