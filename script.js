
  // Initialize the agent on page load.
  const fpPromise = import('https://fpjscdn.net/v3/QdpZ64A9gYBNg5u9xKKj')
    .then(FingerprintJS => FingerprintJS.load({
      region: "ap"
    }))

  // Get the visitorId when you need it.
  fpPromise
    .then(fp => fp.get())
    .then(result => {
      const visitorId = result.visitorId
      console.log(visitorId)
    })
