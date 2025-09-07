const recipeIngredientAyamGoreng = [
    { ingredient: 'Ayam 500gr' },
    { ingredient: 'Bawang putih 3 siung' },
    { ingredient: 'Garam secukupnya' },
    { ingredient: 'Minyak goreng untuk menggoreng' }
];

const recipeStepsAyamGoreng = [
    { step: 'Bersihkan ayam dan potong sesuai selera.', image_url: 'https://asset.kompas.com/crops/ZLYAh1Bx5wzznMQYsR5FUJhbf2U=/0x0:1000x667/1200x800/data/photo/2020/09/19/5f66069a13718.jpg' },
    { step: 'Haluskan bawang putih dan campur dengan garam. Lumuri ayam dengan bumbu ini dan diamkan selama 15 menit.', image_url: 'https://cdn0-production-images-kly.akamaized.net/pwOGZ_sJOFdQVV5oBhT3hWiJ9Xk=/0x0/smart/filters:quality(75):strip_icc():format(jpeg)/kly-media-production/medias/2474598/original/065263100_1543296421-sakit-gigi-theyummylife-com.jpg' },
    { step: 'Panaskan minyak dalam wajan. Goreng ayam hingga kuning keemasan dan matang.', image_url: 'https://media.istockphoto.com/id/186768677/id/foto/menuangkan-minyak-makan-dalam-wajan.jpg?s=612x612&w=0&k=20&c=Zf0hvRQkNkZLDGlHhSsbVZdAmNYXM_57jT7k-dNnJpA=' },
    { step: 'Angkat dan tiriskan. Ayam goreng siap disajikan.', image_url: 'https://www.masakapahariini.com/wp-content/uploads/2023/11/Resep-Ayam-Goreng-Lalapan.jpg' }
];

const recipeIngredientSayurSop = [
    { ingredient: 'Wortel 100gr' },
    { ingredient: 'Kentang 100gr' },
    { ingredient: 'Daun bawang 1 batang' },
    { ingredient: 'Seledri secukupnya' },
    { ingredient: 'Daging ayam 100gr' },
    { ingredient: 'Bawang putih 2 siung' },
    { ingredient: 'Garam dan merica secukupnya' }
];

const recipeStepsSayurSop = [
    { step: 'Rebus daging ayam hingga empuk, kemudian potong-potong.', image_url: 'https://asset.kompas.com/crops/ZLYAh1Bx5wzznMQYsR5FUJhbf2U=/0x0:1000x667/1200x800/data/photo/2020/09/19/5f66069a13718.jpg' },
    { step: 'Masukkan wortel dan kentang ke dalam air rebusan ayam, masak hingga sayuran empuk.', image_url: 'https://crystalsea.id/blog/wp-content/uploads/2024/07/cara-masak-sayur-wortel-dan-kentang.webp' },
    { step: 'Tambahkan daun bawang, seledri, garam, dan merica. Masak sebentar hingga semuanya tercampur rata.', image_url: 'https://blog.pigijo.com/wp-content/uploads/2024/05/Manfaat-Daun-Bawang-dan-Seledri-1.webp' },
    { step: 'Sayur sop siap disajikan selagi hangat.', image_url: 'https://asset.kompas.com/crops/H_XI84PJ3ncIRUgTavITj6tPdpA=/1x0:1280x853/1200x800/data/photo/2022/10/04/633b5a997d22d.jpg' }
];

const recipes = [
    {
        ingredients: recipeIngredientAyamGoreng,
        name: 'Ayam Goreng',
        steps: recipeStepsAyamGoreng,
        thumbnail_url: 'https://www.masakapahariini.com/wp-content/uploads/2023/11/Resep-Ayam-Goreng-Lalapan.jpg',
        // status: 'Belum Dimulai',
        cook_time: '30 Menit'
    },
    {
        ingredients: recipeIngredientSayurSop,
        name: 'Sayur Sop',
        steps: recipeStepsSayurSop,
        thumbnail_url: 'https://asset.kompas.com/crops/H_XI84PJ3ncIRUgTavITj6tPdpA=/1x0:1280x853/1200x800/data/photo/2022/10/04/633b5a997d22d.jpg',
        // status: 'Belum Dimulai',
        cook_time: '45 Menit'
    }
];


export { recipeIngredientAyamGoreng, recipeIngredientSayurSop, recipeStepsAyamGoreng, recipeStepsSayurSop, recipes };
