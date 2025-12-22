export default function Loading() {
    return (
        <div className="flex h-[50vh] w-full items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-foreground" />
                <p className="text-muted-foreground animate-pulse text-sm font-medium">Loading...</p>
            </div>
        </div>
    );
}
