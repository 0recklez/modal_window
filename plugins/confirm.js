$.confirm = function (options) {
    return new Promise((resolve, reject) => {
        const modal = $.modal({
            title: options.title,
            width: '500px',
            closable: false,
            content: options.content,
            onClose() {
                modal.destroy()
            },
            footerButtons: [
                {
                    text: 'Да, удалить', type: 'danger', handler() {
                        modal.close();
                        resolve();
                    }
                },
                {
                    text: 'Нет, оставить', type: 'primary', handler() {
                        modal.close();
                        reject();
                    }
                }
            ]
        })
        setTimeout(() => {
            modal.open()
        }, 100);
    });
};