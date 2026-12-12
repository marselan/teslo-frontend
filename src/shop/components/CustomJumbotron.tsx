interface Props {
    title: string;
    subTitle?: string;
}

const defaultSubtitle = "Minimalist and elegant clothing inspired by the futuristic Tesla design."
export const CustomJumbotron = ({ title, subTitle = "" }: Props) => {
    return (

        < section className="py-10 px-4 lg:px-8 bg-muted/30" >
            <div className="container mx-auto text-center">
                <h1 className="font-montserrat text-1xl lg:text-5xl tracking-tight mb-6">
                    {title}
                </h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    {subTitle || defaultSubtitle}
                </p>
            </div>
        </section >
    )
}
