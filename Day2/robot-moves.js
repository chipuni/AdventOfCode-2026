const real_moves="bgoogvbbggggbbbooovvbbggobroovrobbbbrgrbbgbgbvbbbgrvgbggvbvvrovorbgvbvbrbobvvobgbbgbgorvbgrgrgvgorbrrbroobgvgbbogvvrvvrbvoovorgovbvbbrvrrbvrvbrrbgbgbvrbggoroobbvovbgvvovvbovbvgoovbvvvovrrobobvovggbvrovvgbvovgrrovggbvggvrogorbogvoorbvvbvbovrrobbrorvgvggvrrgrogvorvorobbvrvrogovrgbobbrbbvgogogorgbbgvrvobvrvovbrvvrvoooovrrvgvgboobrgobbrbovorgbvbgbbbrbgbrorogrobobgbogvvrrovrrgrorvbrobgbvvoorbggbgrbvgbobovgbgrgbrgborroggorbogogvovgbrbrrroobovorobgorooggbgvorggrbbbboooovrbbrvbggbvrbbvovgobbbvvoovorbrgvrogbovvrbvbgbgvgvgbrobbgooogbrggorbrgbrgobbogvbgbgbbvobbgvbgrorgrogbvorborbrvgvobrbvoovbvvbvvrrgbgrvvbrbbobbvgvoororooooborrbbbgvovogogrgorbobrbggvoorgrovvogrrrbrgbvbrboobvobovvrrvbbvrvovbgrgvvbvvggovrobogvggobbvvbogbbvbvrvvbvvvogbbvorgggbgrrgvrrrbvogrbrbgggobvbgvgbbbbgborooobbrbrvobbbrgboorbrvvobvbrvovovrborvobbborbrobrrbgvvobooogbvbvovrvbvvbrvgvbbobovvvorbrrvvgrobvgbboogrbrbovgrovbrgbbggvgooovbrogogrgbbvogvggobogrgrrvvvbvbvbgobggvbbgrvbvrrorbgvvgogrbovogrorrgvrrvobbgvobbbvovrbbvggrobovvbbrvvgrrbgobbbgrrbgrgobbgrvgoborogvbgvgboogbbvovrgvbrorobbvvbvvoorvbbgvvborb"

// Convert tho letter of a square to a number.
function square_to_number(square) {
    switch (square) {
        case "r":
            return 0;
        case "o":
            return 1;
        case "y":
            return 2;
        case "g":
            return 3;
        case "b":
            return 4;
        case "v":
            return 5;
        default:
            console.error("Unknown square: ${square}")
            return -99999999;
    }
}

// Given the current square, how far is it to the next square?
function count_squares(currentSquare, nextSquare) {
    const currentNum = square_to_number(currentSquare);
    let nextNum = square_to_number(nextSquare);

    if (nextNum <= currentNum) {
        nextNum += 6;
    }

    return nextNum - currentNum;
}

function sumMoves(moves) {
    let sum = 0;
    let currentSquare = "r";

    for (let pos = 0; pos < moves.length; pos += 1) {
        sum += count_squares(currentSquare, moves.charAt(pos))
        currentSquare = moves.charAt(pos)
    }

    return sum;
}

function count_colors(moves) {
    const colors = [0, 0, 0, 0, 0, 0];

    for (let pos = 0; pos < moves.length; pos += 1) {
        const number = square_to_number(moves.charAt(pos));
        colors[number] += 1
    }

    return colors;
}

function max_length(moves) {
    const colors = count_colors(moves);

    // There were no 'y' == 2 in my string.
    return colors[0] * 6
        + 5 + (colors[5] - 1) * 6
        + 5 + (colors[4] - 1) * 6
        + 5 + (colors[3] - 1) * 6
        + 4 + (colors[1] - 1) * 6;
}

console.log("The original instructions give a distance of:")
console.log(sumMoves(real_moves))

console.log("The longest possible string gives a distance of:")
console.log(max_length(real_moves))