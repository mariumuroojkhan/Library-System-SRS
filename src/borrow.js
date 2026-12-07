const MAX_BOOKS = 5;

function borrowBook(member, book) {
    if (member.loans.length >= MAX_BOOKS) {
        return {
            ok: false,
            message: "Borrow limit of 5 books reached."
        };
    }

    member.loans.push(book);
    return { ok: true };
}

module.exports = { borrowBook };
