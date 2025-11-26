export const middleware = () =>{
 
    console.log('hello middleware')
    return NextResponse.redirect(new URL('/', req.url))
};

export const config = { matcher:[ '/camp' ,'/about']};