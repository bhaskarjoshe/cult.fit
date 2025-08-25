--
-- PostgreSQL database dump
--

-- Dumped from database version 14.18 (Ubuntu 14.18-0ubuntu0.22.04.1)
-- Dumped by pg_dump version 14.18 (Ubuntu 14.18-0ubuntu0.22.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: blogs; Type: TABLE; Schema: public; Owner: bhaskar
--

CREATE TABLE public.blogs (
    id integer NOT NULL,
    title character varying(200) NOT NULL,
    content text NOT NULL,
    author_id integer,
    created_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.blogs OWNER TO bhaskar;

--
-- Name: blogs_id_seq; Type: SEQUENCE; Schema: public; Owner: bhaskar
--

CREATE SEQUENCE public.blogs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.blogs_id_seq OWNER TO bhaskar;

--
-- Name: blogs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bhaskar
--

ALTER SEQUENCE public.blogs_id_seq OWNED BY public.blogs.id;


--
-- Name: bookings; Type: TABLE; Schema: public; Owner: bhaskar
--

CREATE TABLE public.bookings (
    id integer NOT NULL,
    user_id integer NOT NULL,
    center_id integer NOT NULL,
    day character varying(20) NOT NULL,
    "time" character varying(20) NOT NULL,
    status character varying(20),
    created_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.bookings OWNER TO bhaskar;

--
-- Name: bookings_id_seq; Type: SEQUENCE; Schema: public; Owner: bhaskar
--

CREATE SEQUENCE public.bookings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.bookings_id_seq OWNER TO bhaskar;

--
-- Name: bookings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bhaskar
--

ALTER SEQUENCE public.bookings_id_seq OWNED BY public.bookings.id;


--
-- Name: centers; Type: TABLE; Schema: public; Owner: bhaskar
--

CREATE TABLE public.centers (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    address text NOT NULL,
    city character varying(50) NOT NULL,
    latitude numeric(10,8),
    longitude numeric(11,8),
    contact character varying(20),
    created_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.centers OWNER TO bhaskar;

--
-- Name: centers_id_seq; Type: SEQUENCE; Schema: public; Owner: bhaskar
--

CREATE SEQUENCE public.centers_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.centers_id_seq OWNER TO bhaskar;

--
-- Name: centers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bhaskar
--

ALTER SEQUENCE public.centers_id_seq OWNED BY public.centers.id;


--
-- Name: pass_bookings; Type: TABLE; Schema: public; Owner: bhaskar
--

CREATE TABLE public.pass_bookings (
    id integer NOT NULL,
    user_id integer NOT NULL,
    pass_id integer NOT NULL,
    city character varying(100) NOT NULL,
    start_date character varying NOT NULL,
    amount numeric(10,2) NOT NULL,
    selected_plan character varying(50) NOT NULL,
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.pass_bookings OWNER TO bhaskar;

--
-- Name: pass_bookings_id_seq; Type: SEQUENCE; Schema: public; Owner: bhaskar
--

CREATE SEQUENCE public.pass_bookings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.pass_bookings_id_seq OWNER TO bhaskar;

--
-- Name: pass_bookings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bhaskar
--

ALTER SEQUENCE public.pass_bookings_id_seq OWNED BY public.pass_bookings.id;


--
-- Name: passes; Type: TABLE; Schema: public; Owner: bhaskar
--

CREATE TABLE public.passes (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    description text NOT NULL,
    features json,
    price_24_month numeric(10,2),
    price_12_month numeric(10,2),
    price_6_month numeric(10,2),
    price_3_month numeric(10,2),
    price_1_month numeric(10,2),
    created_at timestamp without time zone DEFAULT now(),
    updated_at timestamp without time zone DEFAULT now()
);


ALTER TABLE public.passes OWNER TO bhaskar;

--
-- Name: passes_id_seq; Type: SEQUENCE; Schema: public; Owner: bhaskar
--

CREATE SEQUENCE public.passes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.passes_id_seq OWNER TO bhaskar;

--
-- Name: passes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bhaskar
--

ALTER SEQUENCE public.passes_id_seq OWNED BY public.passes.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: bhaskar
--

CREATE TABLE public.users (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    email character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    age integer,
    gender character varying(10),
    height numeric(5,2),
    weight numeric(5,2),
    goal character varying(100)
);


ALTER TABLE public.users OWNER TO bhaskar;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: bhaskar
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.users_id_seq OWNER TO bhaskar;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: bhaskar
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: blogs id; Type: DEFAULT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.blogs ALTER COLUMN id SET DEFAULT nextval('public.blogs_id_seq'::regclass);


--
-- Name: bookings id; Type: DEFAULT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.bookings ALTER COLUMN id SET DEFAULT nextval('public.bookings_id_seq'::regclass);


--
-- Name: centers id; Type: DEFAULT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.centers ALTER COLUMN id SET DEFAULT nextval('public.centers_id_seq'::regclass);


--
-- Name: pass_bookings id; Type: DEFAULT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.pass_bookings ALTER COLUMN id SET DEFAULT nextval('public.pass_bookings_id_seq'::regclass);


--
-- Name: passes id; Type: DEFAULT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.passes ALTER COLUMN id SET DEFAULT nextval('public.passes_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: blogs; Type: TABLE DATA; Schema: public; Owner: bhaskar
--

COPY public.blogs (id, title, content, author_id, created_at) FROM stdin;
\.


--
-- Data for Name: bookings; Type: TABLE DATA; Schema: public; Owner: bhaskar
--

COPY public.bookings (id, user_id, center_id, day, "time", status, created_at) FROM stdin;
1	1	11	Monday	6:00PM	confirmed	2025-08-20 16:50:55.452308
4	2	31	Mon	6:00 AM - 10:31 PM	confirmed	2025-08-20 18:20:48.000842
7	2	12	Thu	5:00 PM - 9:00 PM	confirmed	2025-08-22 08:53:45.164019
\.


--
-- Data for Name: centers; Type: TABLE DATA; Schema: public; Owner: bhaskar
--

COPY public.centers (id, name, address, city, latitude, longitude, contact, created_at) FROM stdin;
11	Cult HSR Layout	27th Main Rd, Sector 2, HSR Layout	Bangalore	12.91000000	77.64000000	+91-9876543210	2025-08-20 07:25:38.288101
12	Cult Koramangala	80 Feet Rd, 4th Block, Koramangala	Bangalore	12.93520000	77.62450000	+91-9876543211	2025-08-20 07:25:38.288101
13	Cult Indiranagar	100 Feet Rd, Indiranagar 2nd Stage	Bangalore	12.97160000	77.64120000	+91-9876543212	2025-08-20 07:25:38.288101
14	Cult Whitefield	Forum Value Mall, Whitefield Main Rd	Bangalore	12.96980000	77.75000000	+91-9876543213	2025-08-20 07:25:38.288101
15	Cult Jayanagar	9th Block, Near Ragigudda Temple, Jayanagar	Bangalore	12.93040000	77.58080000	+91-9876543214	2025-08-20 07:25:38.288101
16	Cult Malleshwaram	Margosa Rd, 15th Cross, Malleshwaram	Bangalore	13.00120000	77.57130000	+91-9876543215	2025-08-20 07:25:38.288101
17	Cult Bellandur	Outer Ring Rd, Near Ecospace, Bellandur	Bangalore	12.92600000	77.67620000	+91-9876543216	2025-08-20 07:25:38.288101
18	Cult JP Nagar	15th Cross, Near Brigade Millenium, JP Nagar	Bangalore	12.90690000	77.58500000	+91-9876543217	2025-08-20 07:25:38.288101
19	Cult Marathahalli	Outer Ring Rd, Near Innovative Multiplex, Marathahalli	Bangalore	12.95580000	77.70190000	+91-9876543218	2025-08-20 07:25:38.288101
20	Cult RT Nagar	RT Nagar Main Rd, Opp. Reliance Fresh, RT Nagar	Bangalore	13.03050000	77.59270000	+91-9876543219	2025-08-20 07:25:38.288101
21	Cult Saket	Select Citywalk Mall, Saket	Delhi	28.52840000	77.21820000	+91-9876543220	2025-08-20 07:26:04.109962
22	Cult GK 2	M Block Market, GK 2	Delhi	28.54790000	77.24320000	+91-9876543221	2025-08-20 07:26:04.109962
23	Cult Connaught Place	Block A, Connaught Place	Delhi	28.63280000	77.21970000	+91-9876543222	2025-08-20 07:26:04.109962
24	Cult Vasant Kunj	Ambience Mall, Vasant Kunj	Delhi	28.54060000	77.15580000	+91-9876543223	2025-08-20 07:26:04.109962
25	Cult Rohini	Unity One Mall, Rohini Sector 10	Delhi	28.72150000	77.11020000	+91-9876543224	2025-08-20 07:26:04.109962
26	Cult Janakpuri	District Center, Janakpuri West	Delhi	28.62170000	77.08730000	+91-9876543225	2025-08-20 07:26:04.109962
27	Cult Dwarka	Sector 12, Near Metro Station, Dwarka	Delhi	28.58970000	77.05510000	+91-9876543226	2025-08-20 07:26:04.109962
28	Cult Karol Bagh	Ajmal Khan Rd, Karol Bagh	Delhi	28.65140000	77.19070000	+91-9876543227	2025-08-20 07:26:04.109962
29	Cult Shalimar Bagh	Fun City Mall, Shalimar Bagh	Delhi	28.70960000	77.16270000	+91-9876543228	2025-08-20 07:26:04.109962
30	Cult Lajpat Nagar	Central Market, Lajpat Nagar II	Delhi	28.56720000	77.24340000	+91-9876543229	2025-08-20 07:26:04.109962
31	Cult MG Road	MGF Metropolitan Mall, MG Road	Gurgaon	28.47910000	77.07230000	+91-9876543230	2025-08-20 07:26:18.003131
32	Cult Cyber Hub	DLF Cyber City, Phase 2, Cyber Hub	Gurgaon	28.49460000	77.08950000	+91-9876543231	2025-08-20 07:26:18.003131
33	Cult Golf Course Road	Paras Downtown Center, Golf Course Rd	Gurgaon	28.45050000	77.09940000	+91-9876543232	2025-08-20 07:26:18.003131
34	Cult Sohna Road	Spaze iTech Park, Sohna Rd	Gurgaon	28.40920000	77.04190000	+91-9876543233	2025-08-20 07:26:18.003131
35	Cult Sector 29	Leisure Valley Rd, Sector 29	Gurgaon	28.46700000	77.04800000	+91-9876543234	2025-08-20 07:26:18.003131
36	Cult Udyog Vihar	Phase 4, Udyog Vihar	Gurgaon	28.51020000	77.08190000	+91-9876543235	2025-08-20 07:26:18.003131
37	Cult Palam Vihar	Opp. Ansal Plaza Mall, Palam Vihar	Gurgaon	28.51130000	77.04010000	+91-9876543236	2025-08-20 07:26:18.003131
38	Cult DLF Phase 3	Near Moulsari Avenue Metro, DLF Phase 3	Gurgaon	28.49380000	77.10270000	+91-9876543237	2025-08-20 07:26:18.003131
39	Cult South City 2	Baani Square Mall, Sector 50	Gurgaon	28.42140000	77.06730000	+91-9876543238	2025-08-20 07:26:18.003131
40	Cult Ambience Mall	Ambience Mall, NH 48	Gurgaon	28.50420000	77.09750000	+91-9876543239	2025-08-20 07:26:18.003131
41	Cult Gachibowli	Near DLF Cyber City, Gachibowli	Hyderabad	17.44010000	78.34890000	+91-9876543240	2025-08-20 07:27:11.135813
42	Cult Kondapur	Above Reliance Trends, Kothaguda X Road, Kondapur	Hyderabad	17.46950000	78.36390000	+91-9876543241	2025-08-20 07:27:11.135813
43	Cult Banjara Hills	Road No. 2, Near City Center Mall, Banjara Hills	Hyderabad	17.41560000	78.43480000	+91-9876543242	2025-08-20 07:27:11.135813
44	Cult Madhapur	Opposite Metro Pillar 1720, Madhapur	Hyderabad	17.45040000	78.39230000	+91-9876543243	2025-08-20 07:27:11.135813
45	Cult Himayat Nagar	Above Croma, Liberty Rd, Himayat Nagar	Hyderabad	17.40790000	78.48670000	+91-9876543244	2025-08-20 07:27:11.135813
46	Cult Velachery	Phoenix Marketcity Mall, Velachery Main Road	Chennai	12.97920000	80.22060000	+91-9876543245	2025-08-20 07:27:19.266231
47	Cult T Nagar	North Usman Rd, Near Panagal Park, T Nagar	Chennai	13.04180000	80.23330000	+91-9876543246	2025-08-20 07:27:19.266231
48	Cult Anna Nagar	2nd Ave, Near Chintamani, Anna Nagar	Chennai	13.08780000	80.21780000	+91-9876543247	2025-08-20 07:27:19.266231
49	Cult Adyar	LB Road, Near Fortis Malar Hospital, Adyar	Chennai	13.00120000	80.25560000	+91-9876543248	2025-08-20 07:27:19.266231
50	Cult OMR Sholinganallur	Above Nilgiris Supermarket, Sholinganallur, OMR	Chennai	12.90080000	80.22730000	+91-9876543249	2025-08-20 07:27:19.266231
51	Cult Kalyani Nagar	Above Starbucks, North Main Rd, Kalyani Nagar	Pune	18.54960000	73.90390000	+91-9876543250	2025-08-20 07:27:29.327641
52	Cult Viman Nagar	Phoenix Marketcity, Nagar Rd, Viman Nagar	Pune	18.56790000	73.91430000	+91-9876543251	2025-08-20 07:27:29.327641
53	Cult Baner	Opposite Balewadi High Street, Baner	Pune	18.56420000	73.77690000	+91-9876543252	2025-08-20 07:27:29.327641
54	Cult Aundh	DP Road, Near Westend Mall, Aundh	Pune	18.55850000	73.80770000	+91-9876543253	2025-08-20 07:27:29.327641
55	Cult Hinjewadi	Phase 1, Rajiv Gandhi Infotech Park, Hinjewadi	Pune	18.59180000	73.73800000	+91-9876543254	2025-08-20 07:27:29.327641
56	Cult Andheri West	Above Croma, Veera Desai Rd, Andheri West	Mumbai	19.13600000	72.83300000	+91-9876543255	2025-08-20 07:27:36.195742
57	Cult Bandra West	Pali Hill Rd, Opp. Gold's Gym, Bandra West	Mumbai	19.06000000	72.82960000	+91-9876543256	2025-08-20 07:27:36.195742
58	Cult Powai	Hiranandani Gardens, Powai	Mumbai	19.11850000	72.90520000	+91-9876543257	2025-08-20 07:27:36.195742
59	Cult Lower Parel	High Street Phoenix Mall, Senapati Bapat Marg, Lower Parel	Mumbai	19.00260000	72.82600000	+91-9876543258	2025-08-20 07:27:36.195742
60	Cult Malad West	Inorbit Mall, Malad West	Mumbai	19.18610000	72.84240000	+91-9876543259	2025-08-20 07:27:36.195742
\.


--
-- Data for Name: pass_bookings; Type: TABLE DATA; Schema: public; Owner: bhaskar
--

COPY public.pass_bookings (id, user_id, pass_id, city, start_date, amount, selected_plan, created_at, updated_at) FROM stdin;
1	1	1	Gurgaon	2025-08-22	25000.00	12 MONTHS	2025-08-21 15:19:32.765815	2025-08-21 15:19:32.765815
2	1	2	Pune	2025-08-30	35000.00	24 MONTHS	2025-08-21 15:36:34.473747	2025-08-21 15:36:34.473747
3	1	4	Gurgaon	2025-08-26	2000.00	1 MONTH	2025-08-21 15:36:49.714398	2025-08-21 15:36:49.714398
4	2	2	Delhi	2025-08-29	10000.00	6 MONTHS	2025-08-21 23:11:17.894585	2025-08-21 23:11:17.894585
5	2	3	Mumbai	2025-08-29	12000.00	12 MONTHS	2025-08-22 08:54:31.939626	2025-08-22 08:54:31.939626
\.


--
-- Data for Name: passes; Type: TABLE DATA; Schema: public; Owner: bhaskar
--

COPY public.passes (id, name, description, features, price_24_month, price_12_month, price_6_month, price_3_month, price_1_month, created_at, updated_at) FROM stdin;
1	cultpass elite	Unlimited access to group classes, gyms, and at-home workouts.	["Group Classes", "All Gyms", "At-home Workouts"]	40000.00	25000.00	14000.00	6000.00	2500.00	2025-08-20 22:59:29.39	2025-08-20 22:59:29.39
2	cultpass pro	Unlimited access to all pro gyms and at-home workouts.	["Pro Gyms", "At-home Workouts"]	35000.00	18000.00	10000.00	4000.00	2000.00	2025-08-20 23:00:48.659	2025-08-20 23:00:48.659
3	cultpass select	Unlimited access to a single center and at-home workouts.	["Single Center Access", "At-home Workouts"]	\N	12000.00	7000.00	3500.00	1500.00	2025-08-20 23:00:58.201	2025-08-20 23:00:58.201
4	bootcamp	High-intensity group bootcamp training sessions.	["Bootcamp Sessions", "Outdoor/Indoor Training", "Coach Support"]	\N	\N	\N	5000.00	2000.00	2025-08-20 23:01:05.482	2025-08-20 23:01:05.482
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: bhaskar
--

COPY public.users (id, name, email, password, age, gender, height, weight, goal) FROM stdin;
1	Bhaskar Joshe	bhaskarjoshe@gmail.com	$2b$12$uoVSeMBh1orSNhEiRY2mOeDvJr7OH.x8w5DpTm.pq3f3VphddYP9e	25	male	175.00	70.00	Build muscle and stay fit
2	Rohit Joshi	rohitjoshi@gmail.com	$2b$12$ekLc7pVdPkQvv9WvQ3YZWunRXlhtPAA.GrO8IBYGnTdb0rDwJE1/m	21	male	166.00	67.00	Endurance training
3	Abhinav Singh	abhinavsingh@gmail.com	$2b$12$W4Zg4zRmoM4UMUKovkDn.eJ9MzdLJONgb3Co.4h4YI287gdO00ubK	22	male	159.00	55.00	Strength Training
\.


--
-- Name: blogs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bhaskar
--

SELECT pg_catalog.setval('public.blogs_id_seq', 1, false);


--
-- Name: bookings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bhaskar
--

SELECT pg_catalog.setval('public.bookings_id_seq', 7, true);


--
-- Name: centers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bhaskar
--

SELECT pg_catalog.setval('public.centers_id_seq', 60, true);


--
-- Name: pass_bookings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bhaskar
--

SELECT pg_catalog.setval('public.pass_bookings_id_seq', 5, true);


--
-- Name: passes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bhaskar
--

SELECT pg_catalog.setval('public.passes_id_seq', 1, false);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: bhaskar
--

SELECT pg_catalog.setval('public.users_id_seq', 3, true);


--
-- Name: blogs blogs_pkey; Type: CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.blogs
    ADD CONSTRAINT blogs_pkey PRIMARY KEY (id);


--
-- Name: bookings bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_pkey PRIMARY KEY (id);


--
-- Name: centers centers_pkey; Type: CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.centers
    ADD CONSTRAINT centers_pkey PRIMARY KEY (id);


--
-- Name: pass_bookings pass_bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.pass_bookings
    ADD CONSTRAINT pass_bookings_pkey PRIMARY KEY (id);


--
-- Name: passes passes_pkey; Type: CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.passes
    ADD CONSTRAINT passes_pkey PRIMARY KEY (id);


--
-- Name: bookings unique_booking; Type: CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT unique_booking UNIQUE (user_id, center_id, day, "time");


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: ix_blogs_id; Type: INDEX; Schema: public; Owner: bhaskar
--

CREATE INDEX ix_blogs_id ON public.blogs USING btree (id);


--
-- Name: ix_bookings_id; Type: INDEX; Schema: public; Owner: bhaskar
--

CREATE INDEX ix_bookings_id ON public.bookings USING btree (id);


--
-- Name: ix_centers_id; Type: INDEX; Schema: public; Owner: bhaskar
--

CREATE INDEX ix_centers_id ON public.centers USING btree (id);


--
-- Name: ix_pass_bookings_id; Type: INDEX; Schema: public; Owner: bhaskar
--

CREATE INDEX ix_pass_bookings_id ON public.pass_bookings USING btree (id);


--
-- Name: ix_passes_id; Type: INDEX; Schema: public; Owner: bhaskar
--

CREATE INDEX ix_passes_id ON public.passes USING btree (id);


--
-- Name: ix_users_email; Type: INDEX; Schema: public; Owner: bhaskar
--

CREATE UNIQUE INDEX ix_users_email ON public.users USING btree (email);


--
-- Name: ix_users_id; Type: INDEX; Schema: public; Owner: bhaskar
--

CREATE INDEX ix_users_id ON public.users USING btree (id);


--
-- Name: blogs blogs_author_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.blogs
    ADD CONSTRAINT blogs_author_id_fkey FOREIGN KEY (author_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: bookings bookings_center_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_center_id_fkey FOREIGN KEY (center_id) REFERENCES public.centers(id) ON DELETE CASCADE;


--
-- Name: bookings bookings_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: pass_bookings pass_bookings_pass_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.pass_bookings
    ADD CONSTRAINT pass_bookings_pass_id_fkey FOREIGN KEY (pass_id) REFERENCES public.passes(id);


--
-- Name: pass_bookings pass_bookings_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: bhaskar
--

ALTER TABLE ONLY public.pass_bookings
    ADD CONSTRAINT pass_bookings_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id);


--
-- PostgreSQL database dump complete
--

