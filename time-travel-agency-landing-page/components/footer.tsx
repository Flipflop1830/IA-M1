import { Clock } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-border/50 bg-background/50 py-12">
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
                <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
                    <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        <span className="font-serif text-lg font-bold text-foreground">
                            TimeTravel Agency
                        </span>
                    </div>
                    <div className="flex flex-col items-center gap-2 md:items-end">
                        <p className="text-sm text-muted-foreground text-center md:text-right">
                            © 2026 TimeTravel Agency. Tous droits réservés à
                            travers le temps.
                        </p>
                        <p className="text-xs text-muted-foreground/70 text-center md:text-right">
                            Voyagez responsable. Protégez l'intégrité
                            temporelle.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
