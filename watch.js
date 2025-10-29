// Simple JS to show arc info when clicking links in the sidebar
(function(){
    function setupMobileMenu() {
        const menuToggle = document.querySelector('.menu-toggle');
        const sidebar = document.querySelector('.sidebar');
        if (!menuToggle || !sidebar) return;

        // Create backdrop if it doesn't exist
        let backdrop = document.querySelector('.sidebar-backdrop');
        if (!backdrop) {
            backdrop = document.createElement('div');
            backdrop.className = 'sidebar-backdrop';
            document.body.appendChild(backdrop);
        }

        function openMenu() {
            sidebar.classList.add('active');
            menuToggle.classList.add('active');
            backdrop.classList.add('visible');
            // Force overlay positioning in case CSS is being overridden
            sidebar.style.position = 'fixed';
            sidebar.style.top = '70px';
            sidebar.style.left = '0';
            sidebar.style.zIndex = '1200';
            sidebar.style.transform = 'translateX(0)';
            // prevent background scroll when menu open on mobile
            document.documentElement.style.overflow = 'hidden';
            document.body.style.overflow = 'hidden';
        }

        function closeMenu() {
            sidebar.classList.remove('active');
            menuToggle.classList.remove('active');
            backdrop.classList.remove('visible');
            // remove inline overrides so normal CSS takes over
            sidebar.style.position = '';
            sidebar.style.top = '';
            sidebar.style.left = '';
            sidebar.style.zIndex = '';
            sidebar.style.transform = '';
            document.documentElement.style.overflow = '';
            document.body.style.overflow = '';
        }

        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            if (sidebar.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Click on backdrop closes menu
        backdrop.addEventListener('click', closeMenu);

        // Close when a sidebar link is clicked (mobile)
        document.addEventListener('click', function(e) {
            if (e.target.closest('.sidebar a') && window.innerWidth <= 768) {
                closeMenu();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') closeMenu();
        });
    }

    // Llamar a setupMobileMenu cuando el DOM esté listo
    document.addEventListener('DOMContentLoaded', setupMobileMenu);
    const data = {
        'romance-dawn': {
            title: 'Romance Dawn',
            chapters: '1-7',
            episodes: '1-3, 19, 312, Episode of East Blue',
            description: 'Monkey D. Luffy parte en su aventura para formar su tripulación, encontrar el legendario One Piece, y así, ser el Rey de los Piratas.',
            links: [
                [
                { label: '480p', url: 'https://pixeldrain.net/l/bUmh1bd2'},
                { label: '720p', url: 'https://pixeldrain.net/l/RqyRKE4n'},
                { label: '1080p', url: 'https://pixeldrain.net/l/XFQuyses'}
                ],
                [
                { label: 'Dub 480p', url: 'https://pixeldrain.net/l/TK5j5jAR'},
                { label: 'Dub 720p', url: 'https://pixeldrain.net/l/sLHabKWQ'},
                { label: 'Dub 1080p', url: 'https://pixeldrain.net/l/BtYumdMB'}
                ]
            ]
        },
        'ciudad-orange': {
            title: 'Ciudad Orange',
            chapters: '8-21',
            episodes: '4-8',
            description: 'Luffy y Zoro se enfrentan a una colorida tripulación pirata liderada por el capitán Buggy, el Payaso. Se les une una muchacha llamada Nami, quien les ayuda a navegar en este predicamento.',
            links: [
                [
                { label: '480p', url: 'https://pixeldrain.net/l/GUD5avTa'},
                { label: '720p', url: 'https://pixeldrain.net/l/dxhamPZA'},
                { label: '1080p', url: 'https://pixeldrain.net/l/PRgveMgz'}
                ],
                [
                { label: 'Dub 480p', url: 'https://pixeldrain.net/l/EzZQX8mQ'},
                { label: 'Dub 720p', url: 'https://pixeldrain.net/l/FsJqVF5y'},
                { label: 'Dub 1080p', url: 'https://pixeldrain.net/l/kRvqMKKB'}
                ]
            ]
        },
        'villa-syrup': {
            title: 'Villa Syrup',
            chapters: '23-41',
            episodes: '9-18',
            description: 'La novata tripulación pirata de Luffy llega a las laderas de la Villa Syrup. Allí se encuentran con un mentiroso y una conspiración para robar la fortuna de una jovencita.',
            links: [
                [
                { label: '480p', url: 'https://pixeldrain.net/l/hRm8DGop'},
                { label: '720p', url: 'https://pixeldrain.net/l/qXgnj83H'},
                { label: '1080p', url: 'https://pixeldrain.net/l/451MYt5v'}
                ],
                [
                { label: 'Dub 480p', url: 'https://pixeldrain.net/l/MahMENCz'},
                { label: 'Dub 720p', url: 'https://pixeldrain.net/l/5aGbiPev'},
                { label: 'Dub 1080p', url: 'https://pixeldrain.net/l/2sBkvfXU'}
                ]
            ]
        },
        'gaimon': {
            title: 'Gaimon',
            chapters: '42, 22',
            episodes: '18',
            description: 'Con Usopp ahora en la tripulación y un nuevo barco, el Going Merry, a su disposición, los Sombrero de Paja avanzan a la siguiente isla que dicen que tiene un fabuloso tesoro. Allí se encontrarán a un extraño sujeto atascado en una caja, que ha estado buscando el mismo tesoro.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/xWbEfBvd'},
                { label: '1080p', url: 'https://pixeldrain.net/l/VF7nYmPS'}
                ],
                [
                { label: 'Dub 1080p', url: 'https://pixeldrain.net/l/24Z7j5T5'}
                ]
            ]
        },
        'baratie': {
            title: 'Baratie',
            chapters: '42-68',
            episodes: '19-30',
            description: 'Los Sombrero de Paja parten hacia el restaurante marítimo, Baratie, con la esperanza de reclutar a uno de sus cocineros. Mientras, una hambrienta, pero poderosa fuerza asedia al restaurante cuando un amenazante espadachín del Grand Line se aproxima.',
            links: [
                [
                { label: '480p', url: 'https://pixeldrain.net/l/TM3mohHE'},
                { label: '720p', url: 'https://pixeldrain.net/l/EyuwRaV2'},
                { label: '1080p', url: 'https://pixeldrain.net/l/EAENQpzv'}
                ],
                [
                { label: 'Dub 1080p', url: 'https://pixeldrain.net/l/WcxbRUc7'}
                ]
            ]
        },
        'arlong-park': {
            title: 'Arlong Park',
            chapters: '69-95',
            episodes: '31-44',
            description: 'La ciudad natal de Nami ha sido controlada desde hace tiempo por Arlong y su banda de Gyojin (hombres-pez) provenientes del Grand Line. Cuando los Sombrero de Paja llegan, se encuentran que su futura navegante ha dejado atrás unos cuantos detalles clave de sí misma.',
            links: [
                [
                { label: '480p', url: 'https://pixeldrain.net/l/Ss7VVm7j'},
                { label: '720p', url: 'https://pixeldrain.net/l/Z9vWXgLV'},
                { label: '1080p', url: 'https://pixeldrain.net/l/VJjxKX9K'}
                ],
                [
                { label: 'Extended 480p', url: 'https://pixeldrain.net/l/aRzxoAp8'},
                { label: 'Extended 720p', url: 'https://pixeldrain.net/l/9ZG5uZG3'},
                { label: 'Extended 1080p', url: 'https://pixeldrain.net/l/KeGiGTE2'}
                ],
                [
                { label: 'Dub 480p', url: 'https://pixeldrain.net/l/MahMENCz'},
                { label: 'Dub 720p', url: 'https://pixeldrain.net/l/5aGbiPev'},
                { label: 'Dub 1080p', url: 'https://pixeldrain.net/l/2sBkvfXU'}
                ],
                [
                { label: 'Dub Extended 480p', url: 'https://pixeldrain.net/l/DfJwWunA'},
                { label: 'Dub Extended 720p', url: 'https://pixeldrain.net/l/AWv2D5rG'},
                { label: 'Dub Extended 1080p', url: 'https://pixeldrain.net/l/8y5JTHCt'}
                ]
            ]
        },
            'buggy': {
            title: 'Las aventuras de los Piratas de Buggy',
            chapters: '35-75 cover stories',
            episodes: '46-47',
            description: 'Buggy, luego de ser derrotado por Luffy, Zoro y Nami, empieza su contienda por recuperar sus partes del cuerpo y su tripulación, para poder tener su vistosa venganza contra Luffy.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/fu8mK9pz'},
                { label: '1080p', url: 'https://pixeldrain.net/l/9Ky2rqXW'}
                ]
            ]
        },
        'loguetown': {
            title: 'Loguetown',
            chapters: '96-100',
            episodes: '45, 48-49, 51-53',
            description: 'La última isla antes de entrar al Grand Line: Loguetown. Luffy y su tripulación tiran anclas para abastecerse, turistear, y rendir honores al lugar donde Gold Roger dejó su último aliento.',
            links: [
                [
                { label: '480p', url: 'https://pixeldrain.net/l/U8HzX43L'}
                ]
            ]
        },
        'reverse-mountain': {
            title: 'Reverse Mountain',
            chapters: '101-105',
            episodes: '54-55, 61-63',
            description: 'La Reverse Mountain es la entrada al Grand Line. Lo que le espera a los Sombrero de Paja son corrientes de agua imposibles, una ballena gigante, y dudosa gente con nombres clave.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/rpGLWoDC'},
                { label: '1080p', url: 'https://pixeldrain.net/l/T5uWrig4'}
                ],
                [
                { label: 'Dub 1080p', url: 'https://pixeldrain.net/l/SCSn9FRK'}
                ]
            ]
        },
        'whisky-peak': {
            title: 'Whisky Peak',
            chapters: '106-114',
            episodes: '64-67',
            description: 'La primera isla en el Grand Line es sorprendentemente acogedora para piratas. Pero cuando la noche cae, un complot mortal se desmaraña.',
            links: [
                { label: '480p', url: 'https://pixeldrain.net/l/MmFeocei'},
            ]
        },
        'koby-meppo': {
            title: 'El diario de la lucha de Koby-Meppo',
            chapters: '83-119 cover stories',
            episodes: '68-69',
            description: 'Koby y Helmeppo son nuevos en la Marina, pero pronto estarán envueltos en el intento de escape de Morgan. ¿Su valentía podría ganar el respeto de sus superiores -Así como del vicealmirante Garp- o los llevará a su perdición?',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/4piuXiCy'},
                { label: '1080p', url: 'https://pixeldrain.net/l/va3afk9E'}
                ],
                [
                { label: 'Dub 1080p', url: 'https://pixeldrain.net/l/hTCquzqA'}
                ]
            ]
        },
        'little-garden': {
            title: 'Little Garden',
            chapters: '115-129',
            episodes: '70-77',
            description: 'Los Sombrero de Paja juran llevar a la princesa Vivi a Arabasta y su viaje los lleva a Little Garden, una isla prehistórica que alberga a criaturas y personas gigantescas.',
            links: [
                [
                { label: '480p (Incompleto)', url: 'https://pixeldrain.net/l/EDvKHLUP'},
                { label: '720p (Incompleto)', url: 'https://pixeldrain.net/l/QZLankV1'},
                { label: '1080p (Incompleto)', url: 'https://pixeldrain.net/l/Pi31Rch6'},
                { label: '480p (Versión antigua, completo en Drive)', url: 'https://drive.google.com/drive/folders/1yL7uoJoEK42hU0X7aM43GWoLTkASoqxX'},
                { label: '480p Episodio 4 (Versión antigua)', url: 'https://pixeldrain.net/api/file/UxJLs87G'},
                { label: '480p Episodio 5 (Versión antigua, agradecimientos a CarmeloCampos por subirlos)', url: 'https://pixeldrain.net/api/file/UxJLs87G'}

                ],
                [
                { label: 'Dub 480p (Incompleto)', url: 'https://pixeldrain.net/l/GSRs1YQx'},
                { label: 'Dub 720p (Incompleto)', url: 'https://pixeldrain.net/l/KhBJghAH'},
                { label: 'Dub 1080p (Incompleto)', url: 'https://pixeldrain.net/l/ViFsPofx'}
                ]
            ]
        },
        'drum': {
            title: 'Isla de Drum',
            chapters: '130-154',
            episodes: '78-91',
            description: 'Cuando Nami cae enferma, la tripulación hace un desvío de Arabasta para buscar ayuda médica. Terminando en una isla de invierno habitada por una población desconfiada y una sola doctora con un misterioso reno de compañero.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/aF55MzUg'},
                { label: '1080p', url: 'https://pixeldrain.net/l/qp9zQdPR'}
                ],
                [
                { label: 'Dub 1080p', url: 'https://pixeldrain.net/l/Fr3H7Nxc'}
                ]
            ]
        },
        'arabasta': {
            title: 'Arabasta',
            chapters: '155-217',
            episodes: '92-130',
            description: 'Arabasta está al borde de una guerra civil, y depende de la princesa Vivi y los Sombrero de Paja apaciguar la rebelión, revelar el complot de Baroque Works, y derrotar al Shichibukai Crocodile.',
            links: [
                [
                { label: '480p', url: 'https://pixeldrain.net/l/wDvXNLxR'},
                { label: '720p', url: 'https://pixeldrain.net/l/sMx5HsC8'},
                { label: '1080p', url: 'https://pixeldrain.net/l/TBfyMTwy'}
                ]
            ]
        },
        'jaya': {
            title: 'Jaya',
            chapters: '218-236',
            episodes: '144-152',
            description: 'Los Sombrero de Paja buscan la fantástica isla en el cielo, Skypiea, y se dirigen a Jaya para buscar información de dónde se encuentra. Sus convicciones son puestas a prueba por los piratas de Mock Town, pero no todos en la isla son tan escépticos.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/MifrPdu1'},
                { label: '1080p', url: 'https://pixeldrain.net/l/6jcvAu9X'}
                ]
            ]
        },
        'skypiea': {
            title: 'Skypiea',
            chapters: '237-303',
            episodes: '153-195, 203, 207, 225',
            description: 'Llegando a Skypiea, los Sombrero de Paja inmediatamente se encuentran con vistas, objetos e incluso una aduana muy poco familiar. Lo que es más, el Dios de la Isla del Cielo considera que los visitantes del mar azul están haciendo un allanamiento y se desata un juicio sobre ellos.',
            links: [
                [
                { label: '480p', url: 'https://pixeldrain.net/l/MpURum7i'},
                { label: '720p', url: 'https://pixeldrain.net/l/T7oFy8gM'},
                { label: '1080p', url: 'https://pixeldrain.net/l/b6m2XVBd'}
                ],
                [
                { label: '480p Alternate (G-8)', url: 'https://pixeldrain.net/l/j2Kj1CKG'},
                { label: '720p Alternate (G-8)', url: 'https://pixeldrain.net/l/137wGxBk'},
                { label: '1080p Alternate (G-8)', url: 'https://pixeldrain.net/l/uFaeSu3C'}
                ]
            ]
        },
        'long-ring-long-land': {
            title: 'Long Ring Long Land',
            chapters: '304-321',
            episodes: '207-228',
            description: 'En Long Ring Long Land, los Sombrero de Paja son desafiados a un Davy Back Fight. Por lo que tendrán que pasar una serie de juegos con preocupantes resultados, mientras, lo mejor de la Marina ha empezado a prestar atención a ciertos tripulantes de los Sombrero de Paja.',
            links: [
                [
                { label: '1080p (No está oficialmente en One Pace, agradecimientos a ZamuSkl por el enlace y a Nahel27 por los subs)', url: 'https://pixeldrain.net/l/Q5R3Z44u'}
                ]
            ]
        },
        'water-seven': {
            title: 'Water Seven',
            chapters: '322-374',
            episodes: '229-263',
            description: 'Los Sombrero de Paja caen en la gloriosa ciudad de Water Seven, conocida mundialmente por sus astilleros sin precedentes. Los piratas van a preguntar sobre las reparaciones de su barco, pero la ciudad amenaza con quedarse con su dinero, barco y tripulantes.',
            links: [
                [
                { label: '1080p (No está oficialmente en One Pace, agradecimientos a ZamuSkl por el enlace y a Nahel27 por los subs)', url: 'https://pixeldrain.com/l/LQVN7c2N'}
                ]
            ]
        },
        'enies-lobby': {
            title: 'Enies Lobby',
            chapters: '375-430',
            episodes: '264-312',
            description: 'Para poder liberar a Nico Robin de las garras del Gobierno Mundial, los Sombrero de Paja y sus aliados deben invadir la Isla Judicial, Enies Lobby, y derrotar a la prestigiosa unidad clandestina del gobierno: CP9.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/mRywLHQr'},
                { label: '1080p', url: 'https://pixeldrain.net/l/a7WJPWR8'}
                ]
            ]
        },
        'post-enies-lobby': {
            title: 'Post-Enies Lobby',
            chapters: '431-441',
            episodes: '313-325',
            description: 'Los Sombrero de Paja regresan a Water Seven luego del calvario vivido en Enies Lobby. Estando allí y esperando noticias sobre su nuevo barco, se reúnen con un familiar Vicealmirante.',
            links: [
                [
                { label: '1080p (No está oficialmente en One Pace, agradecimientos a ZamuSkl por el enlace y a Nahel27 por los subs)', url: 'https://pixeldrain.com/l/yynRPbkt'}
                ]
            ]
        },
        'thriller-bark': {
            title: 'Thriller Bark',
            chapters: '442-489',
            episodes: '337-381',
            description: 'El próximo destino de los Sombrero de Paja es la Isla Gyojin, pero primero deben atravesar el temido Florian Triangle que es conocido por las terribles y misteriosas cosas que suceden allí, como la desaparición de tripulaciones, esqueletos que hablan, y una isla flotante llena de zombis y más horrores.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/16gHoWqc'}
                ]
            ]
        },
        'sabaody': {
            title: 'Sabaody',
            chapters: '490-513',
            episodes: '385-405',
            description: 'La segunda mitad del Grand Line yace justo al frente, por lo que los Sombrero de Paja se detienen en el Archipiélago Sabaody para planificar cómo avanzar. Pero al estar tan cerca de la Tierra Santa y los cuarteles de la Marina, la tripulación de Luffy se debe enfrentar cara a cara con las fuerzas más oscuras del Gobierno Mundial.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/AHejg5kA'}
                ]
            ]
        },
        'amazon-lily': {
            title: 'Amazon Lily',
            chapters: '514-524',
            episodes: '408-421',
            description: 'Luffy es separado de su tripulación, y se encuentra en una extraña isla en la mitad del Calm Belt... Una isla habitada sólamente por mujeres, donde los hombres tienen totalmente prohibido acceder.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/i3b8qdb5'},
                ]
            ]
        },
        'impel-down': {
            title: 'Impel Down',
            chapters: '525-548',
            episodes: '422-452',
            description: 'Luffy se lanza a una atrevida misión de rescate para liberar a su hermano mayor Ace de la prisión del gobierno, Impel Down. Es una carrera hacia los niveles más bajos de la prisión. Será un viaje a través del infierno.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/hxnfZsPw'},
                ]
            ]
        },
        'mini-mugiwara': {
            title: 'Si fueras a salir de viaje... Las aventuras de los Sombrero de Paja',
            chapters: '543-560 cover stories',
            episodes: '453-456',
            description: 'Si fueras a salir de viaje... Las aventuras de los Sombrero de Paja: En algún lugar del mundo... Sanji se resiste, Robin se encuentra con personas terribles, Franky no es el mismo, Usopp aprende a sobrevivir, Chopper evita convertirse en comida, y Nami informa sobre el clima. A Brook le pagan en bragas, y Zoro... está perdido y molesto.',
            links: [
                [
                { label: '480p', url: 'https://pixeldrain.net/l/s6Kg45rM'},
                { label: '720p', url: 'https://pixeldrain.net/l/Vm4ZALqo'},
                { label: '1080p', url: 'https://pixeldrain.net/l/jbG5Xjek'}
                ],
                [
                { label: 'Dub 480p', url: 'https://pixeldrain.net/l/EBfZaffN'},
                { label: 'Dub 720p', url: 'https://pixeldrain.net/l/rg1fW7cT'},
                { label: 'Dub 1080p', url: 'https://pixeldrain.net/l/CfFX2D3P'}
                ]
            ]
        },
        'marineford': {
            title: 'Marineford',
            chapters: '549-580',
            episodes: '457-489',
            description: 'El pirata Barbablanca y sus aliados por un lado; la Marina y los Shichibukai del otro. Y en el centro de todo, Portgas D. Ace y su pasado oculto y herencia. Luffy corre hacia la tarima de ejecución de Ace en una batalla entre las personas más poderosas del mundo.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/jNXrBerQ'}
                ]
            ]
        },
        '3d2y': {
            title: '3D2Y',
            chapters: '581-597',
            episodes: '490-516',
            description: 'La guerra ha marcado al mundo entero, y Luffy recuerda sus días de niñez cuando conoció a Ace y se volvió su hermano. Para volverse lo suficientemente poderoso para encarar el Nuevo Mundo, Luffy debe tomar una crítica decisión para sí mismo y su tripulación.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/yHhL89hk'},
                { label: '1080p', url: 'https://pixeldrain.net/l/VVqHE6aG'}
                ]
            ]
        },
        'regreso-sabaody': {
            title: 'Regreso a Sabaody',
            chapters: '598-602',
            episodes: '517-522',
            description: 'Dos años han pasado desde que los Sombrero de Paja fueron forzosamente separados, y se han vuelto a juntar en Sabaody más fuertes y aún más comprometidos en la continuación de su viaje.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/uXjV6Pp6'},
                { label: '1080p', url: 'https://pixeldrain.net/l/3NwZvwJ5'}
                ]
            ]
        },
        'isla-gyojin': {
            title: 'Isla Gyojin',
            chapters: '603-653',
            episodes: '523-574',
            description: 'El camino al Nuevo Mundo lleva a los Sombrero de Paja a cientos de leguas bajo el mar, a la isla submarina de los gyojin. Sin embargo, el oscuro pasado de la isla está llegando a un punto de quiebre, y Luffy así como su tripulación están atrapados en el medio del conflicto.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/TjsB32wU'},
                { label: '1080p', url: 'https://pixeldrain.net/l/451MYt5v'}
                ]
            ]
        },
        'punk-hazard': {
            title: 'Punk Hazard',
            chapters: '654-699',
            episodes: '579-625',
            description: 'La primera isla del Nuevo Mundo es un extraño lugar cubierto de llamas en una mitad, y temperaturas congelantes en la otra. En lo que parece ser un lugar inhabitable a primera vista, pronto revelará un laboratorio, un científico maniático, y cierto Shichibukai.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/LunJMVNy'}
                ]
            ]
        },
        'dressrosa': {
            title: 'Dressrosa',
            chapters: '700-800',
            episodes: '629-746',
            description: 'La alianza con Law los lleva a Dressrosa para derrocar el exitoso negocio de Doflamingo. Pero el lunático Shichibukai y autoproclamado gobernante de Dressrosa tiene el control sobre todos y todo.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/CZo48kqJ'}
                ]
            ]
        },
        'zou': {
            title: 'Zou',
            chapters: '801-822',
            episodes: '746-747, 751-776',
            description: 'A Zou no se puede llegar por métodos convencionales, y tampoco es fácil entrar una vez lo encuentras. Dentro de sus calladas murallas vive la Tribu Mink, y los Sombrero de Paja pronto descubrirán que la gente de Zou tiene una pieza clave del puzzle que revela los misterios del mundo.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/Us9cGESX'}
                ]
            ]
        },
        'whole-cake': {
            title: 'Whole Cake',
            chapters: '823-902',
            episodes: '777-877',
            description: 'Luffy no se irá al mar sin su cocinero, así que testarudamente va tras Sanji hacia Whole Cake Island. Sin embargo, golpear la puerta de un Yonkou es algo más fácil de decir que hacer.',
            links: [
                [
                { label: '720p', url: 'https://pixeldrain.net/l/f5Nwx9WC'},
                ]
            ]
        },
        'levely': {
            title: 'Levely',
            chapters: '903-908',
            episodes: '878-889',
            description: 'Cada cuatro años, los líderes del mundo se reúnen en Mary Geoise para discutir en mutuo acuerdo el camino a seguir del gobierno. Pero en este Levely en particular, muchos grupos tienen sus propias intenciones... y otros no están invitados.',
            links: [
                [
                { label: '480p', url: 'https://pixeldrain.net/l/JoHkvDde'},
                { label: '720p', url: 'https://pixeldrain.net/l/oLLoqQH6'},
                { label: '1080p', url: 'https://pixeldrain.net/l/qyupHs6T'}
                ]
            ]
        },
        'wano': {
            title: 'País de Wa',
            chapters: '909-1057',
            episodes: '890-894, 897-1028, 1031-1083, 1085',
            description: 'Los Sombrero de Paja finalmente se reagrupan en el País de Wa para llevar acabo el objetivo final de ellos y sus aliados: ver la caída del Yonkou Kaidou y restaurar el legítimo poder de la familia Kouzuki.',
            links: [
                [
                { label: '480p (Incompleto)', url: 'https://pixeldrain.net/l/umLGLmSf'},
                { label: '720p (Incompleto)', url: 'https://pixeldrain.net/l/tnZteFfr'},
                { label: '1080p (Incompleto)', url: 'https://pixeldrain.net/l/1EvFEuj9'}
                ],
                [
                { label: 'Dub 480p (Incompleto)', url: 'https://pixeldrain.net/l/qBcaQEM3'},
                { label: 'Dub 720p (Incompleto)', url: 'https://pixeldrain.net/l/WeFTe5ne'},
                { label: 'Dub 1080p (Incompleto)', url: 'https://pixeldrain.net/l/xuatxF1w'},
                ],
                [
                { label: 'Puedes continuar Wano con Onigashima Paced (puedes encontrarlo en la parte de Egghead)', url: '#egghead'},
                ]
            ]
        },
        'egghead': {
            title: 'Egghead',
            chapters: '1058-1125',
            episodes: '1086-',
            description: 'Tecnología futurista, monstruos alienígenas gigantes, robots de combate y clones sobrehumanos... ¿Quiénes son todas esas personas que se hacen llamar Dr. Vegapunk, y por qué el gobierno persigue a uno de los suyos?',
            links: [
                [
                { label: '1080p (Incompleto, antes de Onigashima hay que ver el episodio 981 de One Piece y luego de Onigashima hay que ver del 1077 al 1086 antes de Egghead, para ver después del episodio 18 de Egghead hay que ver a partir del episodio 1122. Agradecimientos a nocolegio por subir los episodios y por arreglar los subtítulos)', url: 'https://pixeldrain.com/l/xfatHReF'},
                { label: '1080p (Incompleto, versión alternativa de Onigashima Paced sin los cuadros negros en los subtítulos gracias a ZamuSkl', url: 'https://pixeldrain.net/l/xT1j7WyA'},
                ]
            ]
        }
    };

    // Helpers to update the right column
    const titleEl = document.getElementById('arcTitle');
    const chaptersEl = document.getElementById('arcChaptersValue');
    const episodesEl = document.getElementById('arcEpisodesValue');
    const descEl = document.getElementById('arcDescription');
    const linksContainer = document.getElementById('arcLinks');
    const arcList = document.querySelector('.arc-list');
    const searchInput = document.getElementById('searchInput');
    const arcMetaEl = document.getElementById('arcMeta');

    function setActiveLink(link){
        // remove active and aria-current from previous
        document.querySelectorAll('.arc-list a').forEach(a => { a.classList.remove('active'); a.removeAttribute('aria-current'); });
        if(link){
            link.classList.add('active');
            link.setAttribute('aria-current', 'true');
        }
    }

    function showArc(key, link){
        const item = data[key];
        if(!item) return;
        titleEl.textContent = item.title;
        if(arcMetaEl) arcMetaEl.style.display = '';
        chaptersEl.textContent = item.chapters || '—';
        episodesEl.textContent = item.episodes || '—';
        descEl.textContent = item.description || '';
        // render links/buttons (pixeldrain / drive)
        if(linksContainer){
            linksContainer.innerHTML = '';
            const links = item.links || [];
            if(links.length){
                // If links is an array of rows (each row is an array), render each row as a horizontal line of buttons.
                // If links is a flat array of link objects, render a single row with those buttons.

                const makeButton = (l) => {
                    const a = document.createElement('a');
                    a.className = 'link-button';
                    a.href = l.url || '#';
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';

                    const pd = `<svg class="pd-svg" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.6" fill="none"></circle><path d="M10 8l6 4-6 4V8z" fill="currentColor"></path></svg>`;

                    const spanIcon = document.createElement('span');
                    spanIcon.className = 'pd-icon';
                    // SVG is trusted static markup included in the app
                    spanIcon.innerHTML = pd;

                    const spanText = document.createElement('span');
                    spanText.className = 'link-text';
                    spanText.textContent = l.label;

                    a.appendChild(spanIcon);
                    a.appendChild(spanText);
                    return a;
                };

                // Determine rows. Support three convenient formats:
                // 1) flat array of objects -> single row
                // 2) array of rows (each element is an array) -> each element is a row
                // 3) mixed array (objects and arrays) -> objects are accumulated into the current row; array elements create their own explicit row
                let rows = [];
                if(links.some(el => Array.isArray(el))){
                    // mixed/multi format
                    let current = [];
                    links.forEach(el => {
                        if(Array.isArray(el)){
                            // push any accumulated objects as a row before the explicit row
                            if(current.length) { rows.push(current); current = []; }
                            rows.push(el.slice()); // explicit row
                        } else if(el && typeof el === 'object'){
                            current.push(el);
                        }
                    });
                    if(current.length) rows.push(current);
                } else {
                    // flat array -> single row
                    rows = [links.slice()];
                }

                // Render each computed row
                rows.forEach(row => {
                    const secWrap = document.createElement('div');
                    secWrap.className = 'link-section';
                    const btnRow = document.createElement('div');
                    btnRow.className = 'link-section-row';
                    (row || []).forEach(l => {
                        btnRow.appendChild(makeButton(l));
                    });
                    secWrap.appendChild(btnRow);
                    linksContainer.appendChild(secWrap);
                });
            } else {
                linksContainer.innerHTML = '<span class="no-links">No hay enlaces disponibles</span>';
            }
        }
        setActiveLink(link);
        // update location hash without jumping
        history.replaceState(null, '', '#' + key);
    }

    function showLanding(){
        // show neutral landing state when no arc selected
        titleEl.textContent = 'Selecciona un arco';
        chaptersEl.textContent = '—';
        episodesEl.textContent = '—';
        if(linksContainer) linksContainer.innerHTML = '';
        if(arcMetaEl) arcMetaEl.style.display = 'none';
        setActiveLink(null);
        // remove any hash
        history.replaceState(null, '', location.pathname + location.search);
    }

    // Delegated click handler (guard in case the arc list isn't present)
    if(arcList){
        arcList.addEventListener('click', function(e){
            const a = e.target.closest('a');
            if(!a) return;
            e.preventDefault();
            const href = a.getAttribute('href') || '';
            const key = href.replace(/^#/, '');
            if(key) showArc(key, a);
        });
    }

    // Search/filter sidebar
    if(searchInput){
        const arcNodes = Array.from(document.querySelectorAll('.arc'));
        searchInput.addEventListener('input', function(){
            const q = (this.value || '').trim().toLowerCase();
            if(!q){
                // show all
                arcNodes.forEach(arc => { arc.style.display = ''; Array.from(arc.querySelectorAll('li')).forEach(li => li.style.display = ''); });
                return;
            }
            arcNodes.forEach(arc => {
                let anyVisible = false;
                Array.from(arc.querySelectorAll('li')).forEach(li => {
                    const a = li.querySelector('a');
                    const text = (a ? a.textContent : li.textContent || '').toLowerCase();
                    const ok = text.indexOf(q) !== -1;
                    li.style.display = ok ? '' : 'none';
                    if(ok) anyVisible = true;
                });
                arc.style.display = anyVisible ? '' : 'none';
            });
        });

        // Press Enter to open first visible result
        searchInput.addEventListener('keydown', function(e){
            if(e.key === 'Enter'){
                e.preventDefault();
                // find first visible link
                const first = document.querySelector('.arc-list li:not([style*="display: none"]) a');
                if(first){
                    first.click();
                    // clear input optionally
                }
            }
        });
    }

    // If page loads with hash, open that arc
    window.addEventListener('load', function(){
        const hash = location.hash.replace(/^#/, '');
        if(hash && data[hash]){
            const link = document.querySelector('.arc-list a[href="#' + hash + '"]');
            showArc(hash, link);
        } else {
            showLanding();
        }
    });

})();
