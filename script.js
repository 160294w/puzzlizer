document.addEventListener('DOMContentLoaded', () => {
    const puzzleContainer = document.getElementById('puzzle-container');
    const startButton = document.getElementById('start-button');
    const imageUpload = document.getElementById('image-upload');
    const previewImage = document.getElementById('preview-image');

    const ROWS = 4;
    const COLS = 4;
    const PUZZLE_WIDTH = 400;
    const PUZZLE_HEIGHT = 400;
    const PIECE_WIDTH = PUZZLE_WIDTH / COLS;
    const PIECE_HEIGHT = PUZZLE_HEIGHT / ROWS;

    let pieces = [];
    let draggedPiece = null;
    let imageSrc = null;

    imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            imageSrc = event.target.result;
            previewImage.src = imageSrc;
            puzzleContainer.innerHTML = '<p>画像が選択されました。「スタート」を押してパズルを開始してください。</p>';
        };
        reader.readAsDataURL(file);
    });

    function createPieces() {
        pieces = [];
        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                const piece = document.createElement('div');
                piece.classList.add('puzzle-piece');
                piece.style.width = `${PIECE_WIDTH}px`;
                piece.style.height = `${PIECE_HEIGHT}px`;
                
                piece.style.backgroundImage = `url(${imageSrc})`;
                piece.style.backgroundPosition = `-${j * PIECE_WIDTH}px -${i * PIECE_HEIGHT}px`;

                piece.style.left = `${j * PIECE_WIDTH}px`;
                piece.style.top = `${i * PIECE_HEIGHT}px`;

                piece.dataset.row = i;
                piece.dataset.col = j;

                piece.draggable = true;
                piece.addEventListener('dragstart', onDragStart);
                piece.addEventListener('dragover', onDragOver);
                piece.addEventListener('drop', onDrop);
                
                pieces.push(piece);
            }
        }
    }

    function shuffleAndDisplay() {
        puzzleContainer.innerHTML = '';
        let shuffledPieces = [...pieces].sort(() => Math.random() - 0.5);

        shuffledPieces.forEach((piece, index) => {
            const row = Math.floor(index / COLS);
            const col = index % COLS;
            piece.style.left = `${col * PIECE_WIDTH}px`;
            piece.style.top = `${row * PIECE_HEIGHT}px`;
            puzzleContainer.appendChild(piece);
        });
    }
    
    function onDragStart(e) {
        draggedPiece = e.target;
    }

    function onDragOver(e) {
        e.preventDefault();
    }

    function onDrop(e) {
        e.preventDefault();
        if (!draggedPiece || draggedPiece === e.target) {
            return;
        }

        const droppedOnPiece = e.target;

        // Swap positions
        const tempLeft = draggedPiece.style.left;
        const tempTop = draggedPiece.style.top;
        draggedPiece.style.left = droppedOnPiece.style.left;
        draggedPiece.style.top = droppedOnPiece.style.top;
        droppedOnPiece.style.left = tempLeft;
        droppedOnPiece.style.top = tempTop;

        checkWin();
    }

    function checkWin() {
        let isWin = true;
        const currentPieces = Array.from(puzzleContainer.children);
        
        currentPieces.forEach(piece => {
            const correctRow = parseInt(piece.dataset.row);
            const correctCol = parseInt(piece.dataset.col);
            const currentRow = Math.round(parseInt(piece.style.top) / PIECE_HEIGHT);
            const currentCol = Math.round(parseInt(piece.style.left) / PIECE_WIDTH);

            if (currentRow !== correctRow || currentCol !== correctCol) {
                isWin = false;
            }
        });

        if (isWin) {
            setTimeout(() => {
                alert('パズルが完成しました！');
                // Disable dragging after win
                pieces.forEach(p => p.draggable = false);
            }, 100);
        }
    }

    function startGame() {
        if (!imageSrc) {
            alert('最初に画像をアップロードしてください。');
            return;
        }
        createPieces();
        shuffleAndDisplay();
    }

    startButton.addEventListener('click', startGame);
});
