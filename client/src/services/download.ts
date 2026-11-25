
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
