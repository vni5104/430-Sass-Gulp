const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));

const sassTask = (done) => {
    gulp.src('./scss/main.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(gulp.dest('./hosted'));

    done();
};

const watch = (done) => {
    gulp.watch('./scss', { ignoreInitial: false }, sassTask);
    done();
};

module.exports = {
    sassTask,
    watch,
};