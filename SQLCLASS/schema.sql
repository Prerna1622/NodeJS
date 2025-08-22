create table user(
    id varchar(50) primary key,
    username varchar(50) unique,
    pasword varchar(50) not null,
    email varchar(50) not null
);