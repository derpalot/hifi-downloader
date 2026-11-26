// this should handle the download progres bar and the error handling when the download is not valid for song/album
 const download = () => {
    axios({
        url: 'https://www.placecage.com/3499/3499',
        onDownloadProgress(progress) {
            console.log('download progress:', progress);
        }
    }).then(response => {
        console.log('response has arrived');
    });
};

