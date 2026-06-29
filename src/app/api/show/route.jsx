
export const GET = async () => {
    await new Promise((resolve) => setTimeout(resolve, 4000))
    return new Response("console.log('script loading...')", {
        headers: {
            'content-type' : 'application/javascript'
        }
    })
}