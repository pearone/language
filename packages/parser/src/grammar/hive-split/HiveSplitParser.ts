// Generated from ./src/hive-split/HiveSplitParser.g4 by ANTLR 4.13.1

import * as antlr from "antlr4ng";
import { Token } from "antlr4ng";

import { HiveSplitParserListener } from "./HiveSplitParserListener.js";
import { HiveSplitParserVisitor } from "./HiveSplitParserVisitor.js";

// for running tests with parameters, TODO: discuss strategy for typed parameters in CI
// eslint-disable-next-line no-unused-vars
type int = number;


export class HiveSplitParser extends antlr.Parser {
    public static readonly COMMENT_INPUT = 1;
    public static readonly KW_ABORT = 2;
    public static readonly KW_ACTIVATE = 3;
    public static readonly KW_ACTIVE = 4;
    public static readonly KW_ADD = 5;
    public static readonly KW_ADMIN = 6;
    public static readonly KW_AFTER = 7;
    public static readonly KW_ALL = 8;
    public static readonly KW_ALLOC_FRACTION = 9;
    public static readonly KW_ALTER = 10;
    public static readonly KW_ANALYZE = 11;
    public static readonly KW_AND = 12;
    public static readonly KW_ANTI = 13;
    public static readonly KW_ANY = 14;
    public static readonly KW_APPLICATION = 15;
    public static readonly KW_ARCHIVE = 16;
    public static readonly KW_ARRAY = 17;
    public static readonly KW_AS = 18;
    public static readonly KW_ASC = 19;
    public static readonly KW_AST = 20;
    public static readonly KW_AT = 21;
    public static readonly KW_AUTHORIZATION = 22;
    public static readonly KW_AUTOCOMMIT = 23;
    public static readonly KW_BATCH = 24;
    public static readonly KW_BEFORE = 25;
    public static readonly KW_BETWEEN = 26;
    public static readonly KW_BIGINT = 27;
    public static readonly KW_BINARY = 28;
    public static readonly KW_BOOLEAN = 29;
    public static readonly KW_BOTH = 30;
    public static readonly KW_BUCKET = 31;
    public static readonly KW_BUCKETS = 32;
    public static readonly KW_BY = 33;
    public static readonly KW_CACHE = 34;
    public static readonly KW_CASCADE = 35;
    public static readonly KW_CASE = 36;
    public static readonly KW_CAST = 37;
    public static readonly KW_CBO = 38;
    public static readonly KW_CHANGE = 39;
    public static readonly KW_CHAR = 40;
    public static readonly KW_CHECK = 41;
    public static readonly KW_CLUSTER = 42;
    public static readonly KW_CLUSTERED = 43;
    public static readonly KW_CLUSTERSTATUS = 44;
    public static readonly KW_COLLECTION = 45;
    public static readonly KW_COLUMN = 46;
    public static readonly KW_COLUMNS = 47;
    public static readonly KW_COMMENT = 48;
    public static readonly KW_COMMIT = 49;
    public static readonly KW_COMPACT = 50;
    public static readonly KW_COMPACTIONS = 51;
    public static readonly KW_COMPACT_ID = 52;
    public static readonly KW_COMPUTE = 53;
    public static readonly KW_CONCATENATE = 54;
    public static readonly KW_CONF = 55;
    public static readonly KW_CONSTRAINT = 56;
    public static readonly KW_CONTINUE = 57;
    public static readonly KW_COST = 58;
    public static readonly KW_CREATE = 59;
    public static readonly KW_CRON = 60;
    public static readonly KW_CROSS = 61;
    public static readonly KW_CUBE = 62;
    public static readonly KW_CURRENT = 63;
    public static readonly KW_CURRENT_DATE = 64;
    public static readonly KW_CURRENT_TIMESTAMP = 65;
    public static readonly KW_CURSOR = 66;
    public static readonly KW_DATA = 67;
    public static readonly KW_DATABASE = 68;
    public static readonly KW_DATABASES = 69;
    public static readonly KW_DATACONNECTOR = 70;
    public static readonly KW_DATACONNECTORS = 71;
    public static readonly KW_DATE = 72;
    public static readonly KW_DATETIME = 73;
    public static readonly KW_DAY = 74;
    public static readonly KW_DAYOFWEEK = 75;
    public static readonly KW_DBPROPERTIES = 76;
    public static readonly KW_DCPROPERTIES = 77;
    public static readonly KW_DDL = 78;
    public static readonly KW_DEBUG = 79;
    public static readonly KW_DECIMAL = 80;
    public static readonly KW_DEFAULT = 81;
    public static readonly KW_DEFERRED = 82;
    public static readonly KW_DEFINED = 83;
    public static readonly KW_DELETE = 84;
    public static readonly KW_DELIMITED = 85;
    public static readonly KW_DEPENDENCY = 86;
    public static readonly KW_DESC = 87;
    public static readonly KW_DESCRIBE = 88;
    public static readonly KW_DETAIL = 89;
    public static readonly KW_DIRECTORIES = 90;
    public static readonly KW_DIRECTORY = 91;
    public static readonly KW_DISABLE = 92;
    public static readonly KW_DISTINCT = 93;
    public static readonly KW_DISTRIBUTE = 94;
    public static readonly KW_DISTRIBUTED = 95;
    public static readonly KW_DO = 96;
    public static readonly KW_DOUBLE = 97;
    public static readonly KW_DOW = 98;
    public static readonly KW_DROP = 99;
    public static readonly KW_DUMP = 100;
    public static readonly KW_ELEM_TYPE = 101;
    public static readonly KW_ELSE = 102;
    public static readonly KW_ENABLE = 103;
    public static readonly KW_END = 104;
    public static readonly KW_ENFORCED = 105;
    public static readonly KW_ESCAPED = 106;
    public static readonly KW_EVERY = 107;
    public static readonly KW_EXCEPT = 108;
    public static readonly KW_EXCHANGE = 109;
    public static readonly KW_EXCLUSIVE = 110;
    public static readonly KW_EXECUTE = 111;
    public static readonly KW_EXECUTED = 112;
    public static readonly KW_EXISTS = 113;
    public static readonly KW_EXPIRE_SNAPSHOTS = 114;
    public static readonly KW_EXPLAIN = 115;
    public static readonly KW_EXPORT = 116;
    public static readonly KW_EXPRESSION = 117;
    public static readonly KW_EXTENDED = 118;
    public static readonly KW_EXTERNAL = 119;
    public static readonly KW_EXTRACT = 120;
    public static readonly KW_FALSE = 121;
    public static readonly KW_FETCH = 122;
    public static readonly KW_FIELDS = 123;
    public static readonly KW_FILE = 124;
    public static readonly KW_FILEFORMAT = 125;
    public static readonly KW_FIRST = 126;
    public static readonly KW_FLOAT = 127;
    public static readonly KW_FLOOR = 128;
    public static readonly KW_FOLLOWING = 129;
    public static readonly KW_FOR = 130;
    public static readonly KW_FORCE = 131;
    public static readonly KW_FOREIGN = 132;
    public static readonly KW_FORMAT = 133;
    public static readonly KW_FORMATTED = 134;
    public static readonly KW_FROM = 135;
    public static readonly KW_FULL = 136;
    public static readonly KW_FUNCTION = 137;
    public static readonly KW_FUNCTIONS = 138;
    public static readonly KW_GRANT = 139;
    public static readonly KW_GROUP = 140;
    public static readonly KW_GROUPING = 141;
    public static readonly KW_HAVING = 142;
    public static readonly KW_HOLD_DDLTIME = 143;
    public static readonly KW_HOUR = 144;
    public static readonly KW_IDXPROPERTIES = 145;
    public static readonly KW_IF = 146;
    public static readonly KW_IGNORE = 147;
    public static readonly KW_IMPORT = 148;
    public static readonly KW_IN = 149;
    public static readonly KW_INDEX = 150;
    public static readonly KW_INDEXES = 151;
    public static readonly KW_INNER = 152;
    public static readonly KW_INPATH = 153;
    public static readonly KW_INPUTDRIVER = 154;
    public static readonly KW_INPUTFORMAT = 155;
    public static readonly KW_INSERT = 156;
    public static readonly KW_INT = 157;
    public static readonly KW_INTERSECT = 158;
    public static readonly KW_INTERVAL = 159;
    public static readonly KW_INTO = 160;
    public static readonly KW_IS = 161;
    public static readonly KW_ISOLATION = 162;
    public static readonly KW_ITEMS = 163;
    public static readonly KW_JAR = 164;
    public static readonly KW_JOIN = 165;
    public static readonly KW_JOINCOST = 166;
    public static readonly KW_KEY = 167;
    public static readonly KW_KEYS = 168;
    public static readonly KW_KEY_TYPE = 169;
    public static readonly KW_KILL = 170;
    public static readonly KW_LAST = 171;
    public static readonly KW_LATERAL = 172;
    public static readonly KW_LEADING = 173;
    public static readonly KW_LEFT = 174;
    public static readonly KW_LESS = 175;
    public static readonly KW_LEVEL = 176;
    public static readonly KW_LIKE = 177;
    public static readonly KW_LIMIT = 178;
    public static readonly KW_LINES = 179;
    public static readonly KW_LOAD = 180;
    public static readonly KW_LOCAL = 181;
    public static readonly KW_LOCATION = 182;
    public static readonly KW_LOCK = 183;
    public static readonly KW_LOCKS = 184;
    public static readonly KW_LOGICAL = 185;
    public static readonly KW_LONG = 186;
    public static readonly KW_MACRO = 187;
    public static readonly KW_MANAGED = 188;
    public static readonly KW_MANAGEDLOCATION = 189;
    public static readonly KW_MANAGEMENT = 190;
    public static readonly KW_MAP = 191;
    public static readonly KW_MAPJOIN = 192;
    public static readonly KW_MAPPING = 193;
    public static readonly KW_MATCHED = 194;
    public static readonly KW_MATERIALIZED = 195;
    public static readonly KW_MERGE = 196;
    public static readonly KW_METADATA = 197;
    public static readonly KW_MINUS = 198;
    public static readonly KW_MINUTE = 199;
    public static readonly KW_MONTH = 200;
    public static readonly KW_MORE = 201;
    public static readonly KW_MOVE = 202;
    public static readonly KW_MSCK = 203;
    public static readonly KW_NONE = 204;
    public static readonly KW_NORELY = 205;
    public static readonly KW_NOSCAN = 206;
    public static readonly KW_NOT = 207;
    public static readonly KW_NOVALIDATE = 208;
    public static readonly KW_NO_DROP = 209;
    public static readonly KW_NULL = 210;
    public static readonly KW_NULLS = 211;
    public static readonly KW_OF = 212;
    public static readonly KW_OFFLINE = 213;
    public static readonly KW_OFFSET = 214;
    public static readonly KW_ON = 215;
    public static readonly KW_ONLY = 216;
    public static readonly KW_OPERATOR = 217;
    public static readonly KW_OPTION = 218;
    public static readonly KW_OR = 219;
    public static readonly KW_ORDER = 220;
    public static readonly KW_OUT = 221;
    public static readonly KW_OUTER = 222;
    public static readonly KW_OUTPUTDRIVER = 223;
    public static readonly KW_OUTPUTFORMAT = 224;
    public static readonly KW_OVER = 225;
    public static readonly KW_OVERWRITE = 226;
    public static readonly KW_OWNER = 227;
    public static readonly KW_PARTITION = 228;
    public static readonly KW_PARTITIONED = 229;
    public static readonly KW_PARTITIONS = 230;
    public static readonly KW_PATH = 231;
    public static readonly KW_PERCENT = 232;
    public static readonly KW_PKFK_JOIN = 233;
    public static readonly KW_PLAN = 234;
    public static readonly KW_PLANS = 235;
    public static readonly KW_PLUS = 236;
    public static readonly KW_POOL = 237;
    public static readonly KW_PRECEDING = 238;
    public static readonly KW_PRECISION = 239;
    public static readonly KW_PREPARE = 240;
    public static readonly KW_PRESERVE = 241;
    public static readonly KW_PRIMARY = 242;
    public static readonly KW_PRINCIPALS = 243;
    public static readonly KW_PROCEDURE = 244;
    public static readonly KW_PROTECTION = 245;
    public static readonly KW_PURGE = 246;
    public static readonly KW_QUALIFY = 247;
    public static readonly KW_QUARTER = 248;
    public static readonly KW_QUERY = 249;
    public static readonly KW_QUERY_PARALLELISM = 250;
    public static readonly KW_RANGE = 251;
    public static readonly KW_READ = 252;
    public static readonly KW_READONLY = 253;
    public static readonly KW_READS = 254;
    public static readonly KW_REAL = 255;
    public static readonly KW_REBUILD = 256;
    public static readonly KW_RECORDREADER = 257;
    public static readonly KW_RECORDWRITER = 258;
    public static readonly KW_REDUCE = 259;
    public static readonly KW_REFERENCES = 260;
    public static readonly KW_REGEXP = 261;
    public static readonly KW_RELOAD = 262;
    public static readonly KW_RELY = 263;
    public static readonly KW_REMOTE = 264;
    public static readonly KW_RENAME = 265;
    public static readonly KW_REOPTIMIZATION = 266;
    public static readonly KW_REPAIR = 267;
    public static readonly KW_REPL = 268;
    public static readonly KW_REPLACE = 269;
    public static readonly KW_REPLICATION = 270;
    public static readonly KW_RESOURCE = 271;
    public static readonly KW_RESPECT = 272;
    public static readonly KW_RESTRICT = 273;
    public static readonly KW_REVOKE = 274;
    public static readonly KW_REWRITE = 275;
    public static readonly KW_RIGHT = 276;
    public static readonly KW_RLIKE = 277;
    public static readonly KW_ROLE = 278;
    public static readonly KW_ROLES = 279;
    public static readonly KW_ROLLBACK = 280;
    public static readonly KW_ROLLUP = 281;
    public static readonly KW_ROW = 282;
    public static readonly KW_ROWS = 283;
    public static readonly KW_SCHEDULED = 284;
    public static readonly KW_SCHEDULING_POLICY = 285;
    public static readonly KW_SCHEMA = 286;
    public static readonly KW_SCHEMAS = 287;
    public static readonly KW_SECOND = 288;
    public static readonly KW_SELECT = 289;
    public static readonly KW_SEMI = 290;
    public static readonly KW_SERDE = 291;
    public static readonly KW_SERDEPROPERTIES = 292;
    public static readonly KW_SERVER = 293;
    public static readonly KW_SET = 294;
    public static readonly KW_SETS = 295;
    public static readonly KW_SET_CURRENT_SNAPSHOT = 296;
    public static readonly KW_SHARED = 297;
    public static readonly KW_SHOW = 298;
    public static readonly KW_SHOW_DATABASE = 299;
    public static readonly KW_SKEWED = 300;
    public static readonly KW_SMALLINT = 301;
    public static readonly KW_SNAPSHOT = 302;
    public static readonly KW_SOME = 303;
    public static readonly KW_SORT = 304;
    public static readonly KW_SORTED = 305;
    public static readonly KW_SPEC = 306;
    public static readonly KW_SSL = 307;
    public static readonly KW_START = 308;
    public static readonly KW_STATISTICS = 309;
    public static readonly KW_STATUS = 310;
    public static readonly KW_STORED = 311;
    public static readonly KW_STREAMTABLE = 312;
    public static readonly KW_STRING = 313;
    public static readonly KW_STRUCT = 314;
    public static readonly KW_SUMMARY = 315;
    public static readonly KW_SYNC = 316;
    public static readonly KW_SYSTEM_TIME = 317;
    public static readonly KW_SYSTEM_VERSION = 318;
    public static readonly KW_TABLE = 319;
    public static readonly KW_TABLES = 320;
    public static readonly KW_TABLESAMPLE = 321;
    public static readonly KW_TBLPROPERTIES = 322;
    public static readonly KW_TEMPORARY = 323;
    public static readonly KW_TERMINATED = 324;
    public static readonly KW_THEN = 325;
    public static readonly KW_TIME = 326;
    public static readonly KW_TIMESTAMP = 327;
    public static readonly KW_TIMESTAMPLOCALTZ = 328;
    public static readonly KW_TIMESTAMPTZ = 329;
    public static readonly KW_TINYINT = 330;
    public static readonly KW_TO = 331;
    public static readonly KW_TOUCH = 332;
    public static readonly KW_TRAILING = 333;
    public static readonly KW_TRANSACTION = 334;
    public static readonly KW_TRANSACTIONAL = 335;
    public static readonly KW_TRANSACTIONS = 336;
    public static readonly KW_TRANSFORM = 337;
    public static readonly KW_TRIGGER = 338;
    public static readonly KW_TRIM = 339;
    public static readonly KW_TRUE = 340;
    public static readonly KW_TRUNCATE = 341;
    public static readonly KW_TYPE = 342;
    public static readonly KW_UNARCHIVE = 343;
    public static readonly KW_UNBOUNDED = 344;
    public static readonly KW_UNDO = 345;
    public static readonly KW_UNION = 346;
    public static readonly KW_UNIONTYPE = 347;
    public static readonly KW_UNIQUE = 348;
    public static readonly KW_UNIQUEJOIN = 349;
    public static readonly KW_UNKNOWN = 350;
    public static readonly KW_UNLOCK = 351;
    public static readonly KW_UNMANAGED = 352;
    public static readonly KW_UNSET = 353;
    public static readonly KW_UNSIGNED = 354;
    public static readonly KW_UPDATE = 355;
    public static readonly KW_URI = 356;
    public static readonly KW_URL = 357;
    public static readonly KW_USE = 358;
    public static readonly KW_USER = 359;
    public static readonly KW_USING = 360;
    public static readonly KW_UTC = 361;
    public static readonly KW_UTCTIMESTAMP = 362;
    public static readonly KW_VALIDATE = 363;
    public static readonly KW_VALUES = 364;
    public static readonly KW_VALUE_TYPE = 365;
    public static readonly KW_VARCHAR = 366;
    public static readonly KW_VECTORIZATION = 367;
    public static readonly KW_VIEW = 368;
    public static readonly KW_VIEWS = 369;
    public static readonly KW_WAIT = 370;
    public static readonly KW_WEEK = 371;
    public static readonly KW_WHEN = 372;
    public static readonly KW_WHERE = 373;
    public static readonly KW_WHILE = 374;
    public static readonly KW_WINDOW = 375;
    public static readonly KW_WITH = 376;
    public static readonly KW_WITHIN = 377;
    public static readonly KW_WORK = 378;
    public static readonly KW_WORKLOAD = 379;
    public static readonly KW_WRITE = 380;
    public static readonly KW_YEAR = 381;
    public static readonly KW_ZONE = 382;
    public static readonly KW_ABS = 383;
    public static readonly KW_ACOS = 384;
    public static readonly KW_ADD_MONTHS = 385;
    public static readonly KW_AES_DECRYPT = 386;
    public static readonly KW_AES_ENCRYPT = 387;
    public static readonly KW_ARRAY_CONTAINS = 388;
    public static readonly KW_ASCII = 389;
    public static readonly KW_ASIN = 390;
    public static readonly KW_ASSERT_TRUE = 391;
    public static readonly KW_ATAN = 392;
    public static readonly KW_AVG = 393;
    public static readonly KW_BASE64 = 394;
    public static readonly KW_BIN = 395;
    public static readonly KW_CBRT = 396;
    public static readonly KW_CEIL = 397;
    public static readonly KW_CHARACTER_LENGTH = 398;
    public static readonly KW_CHR = 399;
    public static readonly KW_COALESCE = 400;
    public static readonly KW_COLLECT_LIST = 401;
    public static readonly KW_COLLECT_SET = 402;
    public static readonly KW_CONCAT = 403;
    public static readonly KW_CONCAT_WS = 404;
    public static readonly KW_CONTEXT_NGRAMS = 405;
    public static readonly KW_CONV = 406;
    public static readonly KW_CORR = 407;
    public static readonly KW_COS = 408;
    public static readonly KW_COUNT = 409;
    public static readonly KW_COVAR_POP = 410;
    public static readonly KW_COVAR_SAMP = 411;
    public static readonly KW_CRC32 = 412;
    public static readonly KW_CURRENT_DATABASE = 413;
    public static readonly KW_CURRENT_USER = 414;
    public static readonly KW_DATE_ADD = 415;
    public static readonly KW_DATE_FORMAT = 416;
    public static readonly KW_DATE_SUB = 417;
    public static readonly KW_DATEDIFF = 418;
    public static readonly KW_DECODE = 419;
    public static readonly KW_DEGREES = 420;
    public static readonly KW_E = 421;
    public static readonly KW_ELT = 422;
    public static readonly KW_ENCODE = 423;
    public static readonly KW_EXP = 424;
    public static readonly KW_EXPLODE = 425;
    public static readonly KW_FACTORIAL = 426;
    public static readonly KW_FIELD = 427;
    public static readonly KW_FIND_IN_SET = 428;
    public static readonly KW_FORMAT_NUMBER = 429;
    public static readonly KW_FROM_UNIXTIME = 430;
    public static readonly KW_FROM_UTC_TIMESTAMP = 431;
    public static readonly KW_GET_JSON_OBJECT = 432;
    public static readonly KW_GREATEST = 433;
    public static readonly KW_HASH = 434;
    public static readonly KW_HEX = 435;
    public static readonly KW_HISTOGRAM_NUMERIC = 436;
    public static readonly KW_IN_FILE = 437;
    public static readonly KW_INITCAP = 438;
    public static readonly KW_INLINE = 439;
    public static readonly KW_INSTR = 440;
    public static readonly KW_ISNOTNULL = 441;
    public static readonly KW_ISNULL = 442;
    public static readonly KW_JAVA_METHOD = 443;
    public static readonly KW_JSON_TUPLE = 444;
    public static readonly KW_LAST_DAY = 445;
    public static readonly KW_LEAST = 446;
    public static readonly KW_LENGTH = 447;
    public static readonly KW_LEVENSHTEIN = 448;
    public static readonly KW_LN = 449;
    public static readonly KW_LOCATE = 450;
    public static readonly KW_LOG = 451;
    public static readonly KW_LOG10 = 452;
    public static readonly KW_LOG2 = 453;
    public static readonly KW_LOGGED_IN_USER = 454;
    public static readonly KW_LOWER = 455;
    public static readonly KW_LPAD = 456;
    public static readonly KW_LTRIM = 457;
    public static readonly KW_MAP_KEYS = 458;
    public static readonly KW_MAP_VALUES = 459;
    public static readonly KW_MASK = 460;
    public static readonly KW_MASK_FIRST_N = 461;
    public static readonly KW_MASK_HASH = 462;
    public static readonly KW_MASK_LAST_N = 463;
    public static readonly KW_MASK_SHOW_FIRST_N = 464;
    public static readonly KW_MASK_SHOW_LAST_N = 465;
    public static readonly KW_MAX = 466;
    public static readonly KW_MD5 = 467;
    public static readonly KW_MIN = 468;
    public static readonly KW_MONTHS_BETWEEN = 469;
    public static readonly KW_NAMED_STRUCT = 470;
    public static readonly KW_NEGATIVE = 471;
    public static readonly KW_NEXT_DAY = 472;
    public static readonly KW_NGRAMS = 473;
    public static readonly KW_NTILE = 474;
    public static readonly KW_NULLIF = 475;
    public static readonly KW_NVL = 476;
    public static readonly KW_OCTET_LENGTH = 477;
    public static readonly KW_PARSE_URL = 478;
    public static readonly KW_PARSE_URL_TUPLE = 479;
    public static readonly KW_PERCENTILE = 480;
    public static readonly KW_PERCENTILE_APPROX = 481;
    public static readonly KW_PI = 482;
    public static readonly KW_PMOD = 483;
    public static readonly KW_POSEXPLODE = 484;
    public static readonly KW_POSITIVE = 485;
    public static readonly KW_POW = 486;
    public static readonly KW_PRINTF = 487;
    public static readonly KW_QUOTE = 488;
    public static readonly KW_RADIANS = 489;
    public static readonly KW_RAND = 490;
    public static readonly KW_REFLECT = 491;
    public static readonly KW_REGEXP_EXTRACT = 492;
    public static readonly KW_REGEXP_REPLACE = 493;
    public static readonly KW_REGR_AVGX = 494;
    public static readonly KW_REGR_AVGY = 495;
    public static readonly KW_REGR_COUNT = 496;
    public static readonly KW_REGR_INTERCEPT = 497;
    public static readonly KW_REGR_R2 = 498;
    public static readonly KW_REGR_SLOPE = 499;
    public static readonly KW_REGR_SXX = 500;
    public static readonly KW_REGR_SXY = 501;
    public static readonly KW_REGR_SYY = 502;
    public static readonly KW_REPEAT = 503;
    public static readonly KW_REVERSE = 504;
    public static readonly KW_ROUND = 505;
    public static readonly KW_RPAD = 506;
    public static readonly KW_RTRIM = 507;
    public static readonly KW_SENTENCES = 508;
    public static readonly KW_SHA1 = 509;
    public static readonly KW_SHA2 = 510;
    public static readonly KW_SHIFTLEFT = 511;
    public static readonly KW_SHIFTRIGHT = 512;
    public static readonly KW_SHIFTRIGHTUNSIGNED = 513;
    public static readonly KW_SIGN = 514;
    public static readonly KW_SIN = 515;
    public static readonly KW_SIZE = 516;
    public static readonly KW_SORT_ARRAY = 517;
    public static readonly KW_SOUNDEX = 518;
    public static readonly KW_SPACE = 519;
    public static readonly KW_SPLIT = 520;
    public static readonly KW_SQRT = 521;
    public static readonly KW_STACK = 522;
    public static readonly KW_STDDEV_POP = 523;
    public static readonly KW_STDDEV_SAMP = 524;
    public static readonly KW_STR_TO_MAP = 525;
    public static readonly KW_SUBSTR = 526;
    public static readonly KW_SUBSTRING_INDEX = 527;
    public static readonly KW_SUM = 528;
    public static readonly KW_SURROGATE_KEY = 529;
    public static readonly KW_TAN = 530;
    public static readonly KW_TO_DATE = 531;
    public static readonly KW_TO_UTC_TIMESTAMP = 532;
    public static readonly KW_TRANSLATE = 533;
    public static readonly KW_TRUNC = 534;
    public static readonly KW_UNBASE64 = 535;
    public static readonly KW_UNHEX = 536;
    public static readonly KW_UNIX_TIMESTAMP = 537;
    public static readonly KW_UPPER = 538;
    public static readonly KW_VAR_POP = 539;
    public static readonly KW_VAR_SAMP = 540;
    public static readonly KW_VARIANCE = 541;
    public static readonly KW_VERSION = 542;
    public static readonly KW_WEEKOFYEAR = 543;
    public static readonly KW_WIDTH_BUCKET = 544;
    public static readonly KW_XPATH = 545;
    public static readonly KW_XPATH_BOOLEAN = 546;
    public static readonly KW_XPATH_DOUBLE = 547;
    public static readonly KW_XPATH_FLOAT = 548;
    public static readonly KW_XPATH_INT = 549;
    public static readonly KW_XPATH_LONG = 550;
    public static readonly KW_XPATH_NUMBER = 551;
    public static readonly KW_XPATH_SHORT = 552;
    public static readonly KW_XPATH_STRING = 553;
    public static readonly KW_ROW_NUMBER = 554;
    public static readonly DOT = 555;
    public static readonly COLON = 556;
    public static readonly COMMA = 557;
    public static readonly SEMICOLON = 558;
    public static readonly LPAREN = 559;
    public static readonly RPAREN = 560;
    public static readonly LSQUARE = 561;
    public static readonly RSQUARE = 562;
    public static readonly LCURLY = 563;
    public static readonly RCURLY = 564;
    public static readonly EQUAL = 565;
    public static readonly EQUAL_NS = 566;
    public static readonly NOTEQUAL = 567;
    public static readonly LESSTHANOREQUALTO = 568;
    public static readonly LESSTHAN = 569;
    public static readonly GREATERTHANOREQUALTO = 570;
    public static readonly GREATERTHAN = 571;
    public static readonly DIVIDE = 572;
    public static readonly PLUS = 573;
    public static readonly MINUS = 574;
    public static readonly STAR = 575;
    public static readonly MOD = 576;
    public static readonly DIV = 577;
    public static readonly AMPERSAND = 578;
    public static readonly TILDE = 579;
    public static readonly BITWISEOR = 580;
    public static readonly CONCATENATE = 581;
    public static readonly BITWISEXOR = 582;
    public static readonly QUESTION = 583;
    public static readonly DOLLAR = 584;
    public static readonly StringLiteral = 585;
    public static readonly CharSetLiteral = 586;
    public static readonly IntegralLiteral = 587;
    public static readonly NumberLiteral = 588;
    public static readonly ByteLengthLiteral = 589;
    public static readonly Number = 590;
    public static readonly Identifier = 591;
    public static readonly CharSetName = 592;
    public static readonly WHITE_SPACE = 593;
    public static readonly LINE_COMMENT = 594;
    public static readonly QUERY_HINT = 595;
    public static readonly SHOW_HINT = 596;
    public static readonly HIDDEN_HINT = 597;
    public static readonly RULE_program = 0;
    public static readonly RULE_statement = 1;

    public static readonly literalNames = [
        null, null, "'ABORT'", "'ACTIVATE'", "'ACTIVE'", "'ADD'", "'ADMIN'", 
        "'AFTER'", "'ALL'", "'ALLOC_FRACTION'", "'ALTER'", "'ANALYZE'", 
        "'AND'", "'ANTI'", "'ANY'", "'APPLICATION'", "'ARCHIVE'", "'ARRAY'", 
        "'AS'", "'ASC'", "'AST'", "'AT'", "'AUTHORIZATION'", "'AUTOCOMMIT'", 
        "'KW_BATCH'", "'BEFORE'", "'BETWEEN'", "'BIGINT'", "'BINARY'", "'BOOLEAN'", 
        "'BOTH'", "'BUCKET'", "'BUCKETS'", "'BY'", "'CACHE'", "'CASCADE'", 
        "'CASE'", "'CAST'", "'CBO'", "'CHANGE'", "'CHAR'", "'CHECK'", "'CLUSTER'", 
        "'CLUSTERED'", "'CLUSTERSTATUS'", "'COLLECTION'", "'COLUMN'", "'COLUMNS'", 
        "'COMMENT'", "'COMMIT'", "'COMPACT'", "'COMPACTIONS'", "'COMPACTIONID'", 
        "'COMPUTE'", "'CONCATENATE'", "'CONF'", "'CONSTRAINT'", "'CONTINUE'", 
        "'COST'", "'CREATE'", "'CRON'", "'CROSS'", "'CUBE'", "'CURRENT'", 
        "'CURRENT_DATE'", "'CURRENT_TIMESTAMP'", "'CURSOR'", "'DATA'", "'DATABASE'", 
        "'DATABASES'", "'CONNECTOR'", "'CONNECTORS'", "'DATE'", "'DATETIME'", 
        null, "'KW_DAYOFWEEK'", "'DBPROPERTIES'", "'DCPROPERTIES'", "'DDL'", 
        "'DEBUG'", null, "'DEFAULT'", "'DEFERRED'", "'DEFINED'", "'DELETE'", 
        "'DELIMITED'", "'DEPENDENCY'", "'DESC'", "'DESCRIBE'", "'DETAIL'", 
        "'DIRECTORIES'", "'DIRECTORY'", null, "'DISTINCT'", "'DISTRIBUTE'", 
        "'DISTRIBUTED'", "'DO'", "'DOUBLE'", "'DAYOFWEEK'", "'DROP'", "'DUMP'", 
        "'$ELEM$'", "'ELSE'", null, "'END'", "'ENFORCED'", "'ESCAPED'", 
        "'EVERY'", "'EXCEPT'", "'EXCHANGE'", "'EXCLUSIVE'", "'EXECUTE'", 
        "'EXECUTED'", "'EXISTS'", "'EXPIRE_SNAPSHOTS'", "'EXPLAIN'", "'EXPORT'", 
        "'EXPRESSION'", "'EXTENDED'", "'EXTERNAL'", "'EXTRACT'", "'FALSE'", 
        "'FETCH'", "'FIELDS'", "'FILE'", "'FILEFORMAT'", "'FIRST'", "'FLOAT'", 
        "'FLOOR'", "'FOLLOWING'", "'FOR'", "'FORCE'", "'FOREIGN'", "'FORMAT'", 
        "'FORMATTED'", "'FROM'", "'FULL'", "'FUNCTION'", "'FUNCTIONS'", 
        "'GRANT'", "'GROUP'", "'GROUPING'", "'HAVING'", "'KW_HOLD_DDLTIME'", 
        null, "'IDXPROPERTIES'", "'IF'", "'IGNORE'", "'IMPORT'", "'IN'", 
        "'INDEX'", "'INDEXES'", "'INNER'", "'INPATH'", "'INPUTDRIVER'", 
        "'INPUTFORMAT'", "'INSERT'", null, "'INTERSECT'", "'INTERVAL'", 
        "'INTO'", "'IS'", "'ISOLATION'", "'ITEMS'", "'JAR'", "'JOIN'", "'JOINCOST'", 
        "'KEY'", "'KEYS'", "'$KEY$'", "'KILL'", "'LAST'", "'LATERAL'", "'LEADING'", 
        "'LEFT'", "'LESS'", "'LEVEL'", "'LIKE'", "'LIMIT'", "'LINES'", "'LOAD'", 
        "'LOCAL'", "'LOCATION'", "'LOCK'", "'LOCKS'", "'LOGICAL'", "'LONG'", 
        "'MACRO'", "'MANAGED'", "'MANAGEDLOCATION'", "'MANAGEMENT'", "'MAP'", 
        "'MAPJOIN'", "'MAPPING'", "'MATCHED'", "'MATERIALIZED'", "'MERGE'", 
        "'METADATA'", "'MINUS'", null, null, "'MORE'", "'MOVE'", "'MSCK'", 
        "'NONE'", "'NORELY'", "'NOSCAN'", null, "'NOVALIDATE'", "'KW_NO_DROP'", 
        "'NULL'", "'NULLS'", "'OF'", "'KW_OFFLINE'", "'OFFSET'", "'ON'", 
        "'ONLY'", "'OPERATOR'", "'OPTION'", "'OR'", "'ORDER'", "'OUT'", 
        "'OUTER'", "'OUTPUTDRIVER'", "'OUTPUTFORMAT'", "'OVER'", "'OVERWRITE'", 
        "'OWNER'", "'PARTITION'", "'PARTITIONED'", "'PARTITIONS'", "'PATH'", 
        "'PERCENT'", "'PKFK_JOIN'", "'PLAN'", "'PLANS'", "'PLUS'", "'POOL'", 
        "'PRECEDING'", "'PRECISION'", "'PREPARE'", "'PRESERVE'", "'PRIMARY'", 
        "'PRINCIPALS'", "'PROCEDURE'", "'KW_PROTECTION'", "'PURGE'", "'QUALIFY'", 
        "'QUARTER'", "'QUERY'", "'QUERY_PARALLELISM'", "'RANGE'", "'READ'", 
        "'KW_READONLY'", "'READS'", "'REAL'", "'REBUILD'", "'RECORDREADER'", 
        "'RECORDWRITER'", "'REDUCE'", "'REFERENCES'", "'REGEXP'", "'RELOAD'", 
        "'RELY'", "'REMOTE'", "'RENAME'", "'REOPTIMIZATION'", "'REPAIR'", 
        "'REPL'", "'REPLACE'", "'REPLICATION'", "'RESOURCE'", "'RESPECT'", 
        "'RESTRICT'", "'REVOKE'", "'REWRITE'", "'RIGHT'", "'RLIKE'", "'ROLE'", 
        "'ROLES'", "'ROLLBACK'", "'ROLLUP'", "'ROW'", "'ROWS'", "'SCHEDULED'", 
        "'SCHEDULING_POLICY'", "'SCHEMA'", "'SCHEMAS'", null, "'SELECT'", 
        "'SEMI'", "'SERDE'", "'SERDEPROPERTIES'", "'SERVER'", "'SET'", "'SETS'", 
        "'SET_CURRENT_SNAPSHOT'", "'SHARED'", "'SHOW'", "'SHOW_DATABASE'", 
        "'SKEWED'", "'SMALLINT'", "'SNAPSHOT'", "'SOME'", "'SORT'", "'SORTED'", 
        "'SPEC'", "'SSL'", "'START'", "'STATISTICS'", "'STATUS'", "'STORED'", 
        "'STREAMTABLE'", "'STRING'", "'STRUCT'", "'SUMMARY'", "'SYNC'", 
        "'SYSTEM_TIME'", "'SYSTEM_VERSION'", "'TABLE'", "'TABLES'", "'TABLESAMPLE'", 
        "'TBLPROPERTIES'", "'TEMPORARY'", "'TERMINATED'", "'THEN'", "'TIME'", 
        "'TIMESTAMP'", "'TIMESTAMPLOCALTZ'", "'KW_TIMESTAMPTZ'", "'TINYINT'", 
        "'TO'", "'TOUCH'", "'TRAILING'", "'TRANSACTION'", "'TRANSACTIONAL'", 
        "'TRANSACTIONS'", "'TRANSFORM'", "'TRIGGER'", "'TRIM'", "'TRUE'", 
        "'TRUNCATE'", "'TYPE'", "'UNARCHIVE'", "'UNBOUNDED'", "'UNDO'", 
        "'UNION'", "'UNIONTYPE'", "'UNIQUE'", "'UNIQUEJOIN'", "'UNKNOWN'", 
        "'UNLOCK'", "'UNMANAGED'", "'UNSET'", "'UNSIGNED'", "'UPDATE'", 
        "'URI'", "'URL'", "'USE'", "'USER'", "'USING'", "'UTC'", "'UTC_TMESTAMP'", 
        "'VALIDATE'", "'VALUES'", "'$VALUE$'", "'VARCHAR'", "'VECTORIZATION'", 
        "'VIEW'", "'VIEWS'", "'WAIT'", null, "'WHEN'", "'WHERE'", "'WHILE'", 
        "'WINDOW'", "'WITH'", "'WITHIN'", "'WORK'", "'WORKLOAD'", "'WRITE'", 
        null, "'ZONE'", "'ABS'", "'ACOS'", "'ADD_MONTHS'", "'AES_DECRYPT'", 
        "'AES_ENCRYPT'", "'ARRAY_CONTAINS'", "'ASCII'", "'ASIN'", "'ASSERT_TRUE'", 
        "'ATAN'", "'AVG'", "'BASE64'", "'BIN'", "'CBRT'", "'CEIL'", "'CHARACTER_LENGTH'", 
        "'CHR'", "'COALESCE'", "'COLLECT_LIST'", "'COLLECT_SET'", "'CONCAT'", 
        "'CONCAT_WS'", "'CONTEXT_NGRAMS'", "'CONV'", "'CORR'", "'COS'", 
        "'COUNT'", "'COVAR_POP'", "'COVAR_SAMP'", "'CRC32'", "'CURRENT_DATABASE'", 
        "'CURRENT_USER'", "'DATE_ADD'", "'DATE_FORMAT'", "'DATE_SUB'", "'DATEDIFF'", 
        "'DECODE'", "'DEGREES'", "'E'", "'ELT'", "'ENCODE'", "'EXP'", "'EXPLODE'", 
        "'FACTORIAL'", "'FIELD'", "'FIND_IN_SET'", "'FORMAT_NUMBER'", "'FROM_UNIXTIME'", 
        "'FROM_UTC_TIMESTAMP'", "'GET_JSON_OBJECT'", "'GREATEST'", "'HASH'", 
        "'HEX'", "'HISTOGRAM_NUMERIC'", "'IN_FILE'", "'INITCAP'", "'INLINE'", 
        "'INSTR'", "'ISNOTNULL'", "'ISNULL'", "'JAVA_METHOD'", "'JSON_TUPLE'", 
        "'LAST_DAY'", "'LEAST'", "'LENGTH'", "'LEVENSHTEIN'", "'LN'", "'LOCATE'", 
        "'LOG'", "'LOG10'", "'LOG2'", "'LOGGED_IN_USER'", "'LOWER'", "'LPAD'", 
        "'LTRIM'", "'MAP_KEYS'", "'MAP_VALUES'", "'MASK'", "'MASK_FIRST_N'", 
        "'MASK_HASH'", "'MASK_LAST_N'", "'MASK_SHOW_FIRST_N'", "'MASK_SHOW_LAST_N'", 
        "'MAX'", "'MD5'", "'MIN'", "'MONTHS_BETWEEN'", "'NAMED_STRUCT'", 
        "'NEGATIVE'", "'NEXT_DAY'", "'NGRAMS'", "'NTILE'", "'NULLIF'", "'NVL'", 
        "'OCTET_LENGTH'", "'PARSE_URL'", "'PARSE_URL_TUPLE'", "'PERCENTILE'", 
        "'PERCENTILE_APPROX'", "'PI'", "'PMOD'", "'POSEXPLODE'", "'POSITIVE'", 
        "'POW'", "'PRINTF'", "'QUOTE'", "'RADIANS'", "'RAND'", "'REFLECT'", 
        "'REGEXP_EXTRACT'", "'REGEXP_REPLACE'", "'REGR_AVGX'", "'REGR_AVGY'", 
        "'REGR_COUNT'", "'REGR_INTERCEPT'", "'REGR_R2'", "'REGR_SLOPE'", 
        "'REGR_SXX'", "'REGR_SXY'", "'REGR_SYY'", "'REPEAT'", "'REVERSE'", 
        "'ROUND'", "'RPAD'", "'RTRIM'", "'SENTENCES'", "'SHA1'", "'SHA2'", 
        "'SHIFTLEFT'", "'SHIFTRIGHT'", "'SHIFTRIGHTUNSIGNED'", "'SIGN'", 
        "'SIN'", "'SIZE'", "'SORT_ARRAY'", "'SOUNDEX'", "'SPACE'", "'SPLIT'", 
        "'SQRT'", "'STACK'", "'STDDEV_POP'", "'STDDEV_SAMP'", "'STR_TO_MAP'", 
        "'SUBSTR'", "'SUBSTRING_INDEX'", "'SUM'", "'SURROGATE_KEY'", "'TAN'", 
        "'TO_DATE'", "'TO_UTC_TIMESTAMP'", "'TRANSLATE'", "'TRUNC'", "'UNBASE64'", 
        "'UNHEX'", "'UNIX_TIMESTAMP'", "'UPPER'", "'VAR_POP'", "'VAR_SAMP'", 
        "'VARIANCE'", "'VERSION'", "'WEEKOFYEAR'", "'WIDTH_BUCKET'", "'XPATH'", 
        "'XPATH_BOOLEAN'", "'XPATH_DOUBLE'", "'XPATH_FLOAT'", "'XPATH_INT'", 
        "'XPATH_LONG'", "'XPATH_NUMBER'", "'XPATH_SHORT'", "'XPATH_STRING'", 
        "'ROW_NUMBER'", "'.'", "':'", "','", "';'", "'('", "')'", "'['", 
        "']'", "'{'", "'}'", null, "'<=>'", null, "'<='", "'<'", "'>='", 
        "'>'", "'/'", "'+'", "'-'", "'*'", "'%'", "'DIV'", "'&'", "'~'", 
        "'|'", "'||'", "'^'", "'?'", "'$'"
    ];

    public static readonly symbolicNames = [
        null, "COMMENT_INPUT", "KW_ABORT", "KW_ACTIVATE", "KW_ACTIVE", "KW_ADD", 
        "KW_ADMIN", "KW_AFTER", "KW_ALL", "KW_ALLOC_FRACTION", "KW_ALTER", 
        "KW_ANALYZE", "KW_AND", "KW_ANTI", "KW_ANY", "KW_APPLICATION", "KW_ARCHIVE", 
        "KW_ARRAY", "KW_AS", "KW_ASC", "KW_AST", "KW_AT", "KW_AUTHORIZATION", 
        "KW_AUTOCOMMIT", "KW_BATCH", "KW_BEFORE", "KW_BETWEEN", "KW_BIGINT", 
        "KW_BINARY", "KW_BOOLEAN", "KW_BOTH", "KW_BUCKET", "KW_BUCKETS", 
        "KW_BY", "KW_CACHE", "KW_CASCADE", "KW_CASE", "KW_CAST", "KW_CBO", 
        "KW_CHANGE", "KW_CHAR", "KW_CHECK", "KW_CLUSTER", "KW_CLUSTERED", 
        "KW_CLUSTERSTATUS", "KW_COLLECTION", "KW_COLUMN", "KW_COLUMNS", 
        "KW_COMMENT", "KW_COMMIT", "KW_COMPACT", "KW_COMPACTIONS", "KW_COMPACT_ID", 
        "KW_COMPUTE", "KW_CONCATENATE", "KW_CONF", "KW_CONSTRAINT", "KW_CONTINUE", 
        "KW_COST", "KW_CREATE", "KW_CRON", "KW_CROSS", "KW_CUBE", "KW_CURRENT", 
        "KW_CURRENT_DATE", "KW_CURRENT_TIMESTAMP", "KW_CURSOR", "KW_DATA", 
        "KW_DATABASE", "KW_DATABASES", "KW_DATACONNECTOR", "KW_DATACONNECTORS", 
        "KW_DATE", "KW_DATETIME", "KW_DAY", "KW_DAYOFWEEK", "KW_DBPROPERTIES", 
        "KW_DCPROPERTIES", "KW_DDL", "KW_DEBUG", "KW_DECIMAL", "KW_DEFAULT", 
        "KW_DEFERRED", "KW_DEFINED", "KW_DELETE", "KW_DELIMITED", "KW_DEPENDENCY", 
        "KW_DESC", "KW_DESCRIBE", "KW_DETAIL", "KW_DIRECTORIES", "KW_DIRECTORY", 
        "KW_DISABLE", "KW_DISTINCT", "KW_DISTRIBUTE", "KW_DISTRIBUTED", 
        "KW_DO", "KW_DOUBLE", "KW_DOW", "KW_DROP", "KW_DUMP", "KW_ELEM_TYPE", 
        "KW_ELSE", "KW_ENABLE", "KW_END", "KW_ENFORCED", "KW_ESCAPED", "KW_EVERY", 
        "KW_EXCEPT", "KW_EXCHANGE", "KW_EXCLUSIVE", "KW_EXECUTE", "KW_EXECUTED", 
        "KW_EXISTS", "KW_EXPIRE_SNAPSHOTS", "KW_EXPLAIN", "KW_EXPORT", "KW_EXPRESSION", 
        "KW_EXTENDED", "KW_EXTERNAL", "KW_EXTRACT", "KW_FALSE", "KW_FETCH", 
        "KW_FIELDS", "KW_FILE", "KW_FILEFORMAT", "KW_FIRST", "KW_FLOAT", 
        "KW_FLOOR", "KW_FOLLOWING", "KW_FOR", "KW_FORCE", "KW_FOREIGN", 
        "KW_FORMAT", "KW_FORMATTED", "KW_FROM", "KW_FULL", "KW_FUNCTION", 
        "KW_FUNCTIONS", "KW_GRANT", "KW_GROUP", "KW_GROUPING", "KW_HAVING", 
        "KW_HOLD_DDLTIME", "KW_HOUR", "KW_IDXPROPERTIES", "KW_IF", "KW_IGNORE", 
        "KW_IMPORT", "KW_IN", "KW_INDEX", "KW_INDEXES", "KW_INNER", "KW_INPATH", 
        "KW_INPUTDRIVER", "KW_INPUTFORMAT", "KW_INSERT", "KW_INT", "KW_INTERSECT", 
        "KW_INTERVAL", "KW_INTO", "KW_IS", "KW_ISOLATION", "KW_ITEMS", "KW_JAR", 
        "KW_JOIN", "KW_JOINCOST", "KW_KEY", "KW_KEYS", "KW_KEY_TYPE", "KW_KILL", 
        "KW_LAST", "KW_LATERAL", "KW_LEADING", "KW_LEFT", "KW_LESS", "KW_LEVEL", 
        "KW_LIKE", "KW_LIMIT", "KW_LINES", "KW_LOAD", "KW_LOCAL", "KW_LOCATION", 
        "KW_LOCK", "KW_LOCKS", "KW_LOGICAL", "KW_LONG", "KW_MACRO", "KW_MANAGED", 
        "KW_MANAGEDLOCATION", "KW_MANAGEMENT", "KW_MAP", "KW_MAPJOIN", "KW_MAPPING", 
        "KW_MATCHED", "KW_MATERIALIZED", "KW_MERGE", "KW_METADATA", "KW_MINUS", 
        "KW_MINUTE", "KW_MONTH", "KW_MORE", "KW_MOVE", "KW_MSCK", "KW_NONE", 
        "KW_NORELY", "KW_NOSCAN", "KW_NOT", "KW_NOVALIDATE", "KW_NO_DROP", 
        "KW_NULL", "KW_NULLS", "KW_OF", "KW_OFFLINE", "KW_OFFSET", "KW_ON", 
        "KW_ONLY", "KW_OPERATOR", "KW_OPTION", "KW_OR", "KW_ORDER", "KW_OUT", 
        "KW_OUTER", "KW_OUTPUTDRIVER", "KW_OUTPUTFORMAT", "KW_OVER", "KW_OVERWRITE", 
        "KW_OWNER", "KW_PARTITION", "KW_PARTITIONED", "KW_PARTITIONS", "KW_PATH", 
        "KW_PERCENT", "KW_PKFK_JOIN", "KW_PLAN", "KW_PLANS", "KW_PLUS", 
        "KW_POOL", "KW_PRECEDING", "KW_PRECISION", "KW_PREPARE", "KW_PRESERVE", 
        "KW_PRIMARY", "KW_PRINCIPALS", "KW_PROCEDURE", "KW_PROTECTION", 
        "KW_PURGE", "KW_QUALIFY", "KW_QUARTER", "KW_QUERY", "KW_QUERY_PARALLELISM", 
        "KW_RANGE", "KW_READ", "KW_READONLY", "KW_READS", "KW_REAL", "KW_REBUILD", 
        "KW_RECORDREADER", "KW_RECORDWRITER", "KW_REDUCE", "KW_REFERENCES", 
        "KW_REGEXP", "KW_RELOAD", "KW_RELY", "KW_REMOTE", "KW_RENAME", "KW_REOPTIMIZATION", 
        "KW_REPAIR", "KW_REPL", "KW_REPLACE", "KW_REPLICATION", "KW_RESOURCE", 
        "KW_RESPECT", "KW_RESTRICT", "KW_REVOKE", "KW_REWRITE", "KW_RIGHT", 
        "KW_RLIKE", "KW_ROLE", "KW_ROLES", "KW_ROLLBACK", "KW_ROLLUP", "KW_ROW", 
        "KW_ROWS", "KW_SCHEDULED", "KW_SCHEDULING_POLICY", "KW_SCHEMA", 
        "KW_SCHEMAS", "KW_SECOND", "KW_SELECT", "KW_SEMI", "KW_SERDE", "KW_SERDEPROPERTIES", 
        "KW_SERVER", "KW_SET", "KW_SETS", "KW_SET_CURRENT_SNAPSHOT", "KW_SHARED", 
        "KW_SHOW", "KW_SHOW_DATABASE", "KW_SKEWED", "KW_SMALLINT", "KW_SNAPSHOT", 
        "KW_SOME", "KW_SORT", "KW_SORTED", "KW_SPEC", "KW_SSL", "KW_START", 
        "KW_STATISTICS", "KW_STATUS", "KW_STORED", "KW_STREAMTABLE", "KW_STRING", 
        "KW_STRUCT", "KW_SUMMARY", "KW_SYNC", "KW_SYSTEM_TIME", "KW_SYSTEM_VERSION", 
        "KW_TABLE", "KW_TABLES", "KW_TABLESAMPLE", "KW_TBLPROPERTIES", "KW_TEMPORARY", 
        "KW_TERMINATED", "KW_THEN", "KW_TIME", "KW_TIMESTAMP", "KW_TIMESTAMPLOCALTZ", 
        "KW_TIMESTAMPTZ", "KW_TINYINT", "KW_TO", "KW_TOUCH", "KW_TRAILING", 
        "KW_TRANSACTION", "KW_TRANSACTIONAL", "KW_TRANSACTIONS", "KW_TRANSFORM", 
        "KW_TRIGGER", "KW_TRIM", "KW_TRUE", "KW_TRUNCATE", "KW_TYPE", "KW_UNARCHIVE", 
        "KW_UNBOUNDED", "KW_UNDO", "KW_UNION", "KW_UNIONTYPE", "KW_UNIQUE", 
        "KW_UNIQUEJOIN", "KW_UNKNOWN", "KW_UNLOCK", "KW_UNMANAGED", "KW_UNSET", 
        "KW_UNSIGNED", "KW_UPDATE", "KW_URI", "KW_URL", "KW_USE", "KW_USER", 
        "KW_USING", "KW_UTC", "KW_UTCTIMESTAMP", "KW_VALIDATE", "KW_VALUES", 
        "KW_VALUE_TYPE", "KW_VARCHAR", "KW_VECTORIZATION", "KW_VIEW", "KW_VIEWS", 
        "KW_WAIT", "KW_WEEK", "KW_WHEN", "KW_WHERE", "KW_WHILE", "KW_WINDOW", 
        "KW_WITH", "KW_WITHIN", "KW_WORK", "KW_WORKLOAD", "KW_WRITE", "KW_YEAR", 
        "KW_ZONE", "KW_ABS", "KW_ACOS", "KW_ADD_MONTHS", "KW_AES_DECRYPT", 
        "KW_AES_ENCRYPT", "KW_ARRAY_CONTAINS", "KW_ASCII", "KW_ASIN", "KW_ASSERT_TRUE", 
        "KW_ATAN", "KW_AVG", "KW_BASE64", "KW_BIN", "KW_CBRT", "KW_CEIL", 
        "KW_CHARACTER_LENGTH", "KW_CHR", "KW_COALESCE", "KW_COLLECT_LIST", 
        "KW_COLLECT_SET", "KW_CONCAT", "KW_CONCAT_WS", "KW_CONTEXT_NGRAMS", 
        "KW_CONV", "KW_CORR", "KW_COS", "KW_COUNT", "KW_COVAR_POP", "KW_COVAR_SAMP", 
        "KW_CRC32", "KW_CURRENT_DATABASE", "KW_CURRENT_USER", "KW_DATE_ADD", 
        "KW_DATE_FORMAT", "KW_DATE_SUB", "KW_DATEDIFF", "KW_DECODE", "KW_DEGREES", 
        "KW_E", "KW_ELT", "KW_ENCODE", "KW_EXP", "KW_EXPLODE", "KW_FACTORIAL", 
        "KW_FIELD", "KW_FIND_IN_SET", "KW_FORMAT_NUMBER", "KW_FROM_UNIXTIME", 
        "KW_FROM_UTC_TIMESTAMP", "KW_GET_JSON_OBJECT", "KW_GREATEST", "KW_HASH", 
        "KW_HEX", "KW_HISTOGRAM_NUMERIC", "KW_IN_FILE", "KW_INITCAP", "KW_INLINE", 
        "KW_INSTR", "KW_ISNOTNULL", "KW_ISNULL", "KW_JAVA_METHOD", "KW_JSON_TUPLE", 
        "KW_LAST_DAY", "KW_LEAST", "KW_LENGTH", "KW_LEVENSHTEIN", "KW_LN", 
        "KW_LOCATE", "KW_LOG", "KW_LOG10", "KW_LOG2", "KW_LOGGED_IN_USER", 
        "KW_LOWER", "KW_LPAD", "KW_LTRIM", "KW_MAP_KEYS", "KW_MAP_VALUES", 
        "KW_MASK", "KW_MASK_FIRST_N", "KW_MASK_HASH", "KW_MASK_LAST_N", 
        "KW_MASK_SHOW_FIRST_N", "KW_MASK_SHOW_LAST_N", "KW_MAX", "KW_MD5", 
        "KW_MIN", "KW_MONTHS_BETWEEN", "KW_NAMED_STRUCT", "KW_NEGATIVE", 
        "KW_NEXT_DAY", "KW_NGRAMS", "KW_NTILE", "KW_NULLIF", "KW_NVL", "KW_OCTET_LENGTH", 
        "KW_PARSE_URL", "KW_PARSE_URL_TUPLE", "KW_PERCENTILE", "KW_PERCENTILE_APPROX", 
        "KW_PI", "KW_PMOD", "KW_POSEXPLODE", "KW_POSITIVE", "KW_POW", "KW_PRINTF", 
        "KW_QUOTE", "KW_RADIANS", "KW_RAND", "KW_REFLECT", "KW_REGEXP_EXTRACT", 
        "KW_REGEXP_REPLACE", "KW_REGR_AVGX", "KW_REGR_AVGY", "KW_REGR_COUNT", 
        "KW_REGR_INTERCEPT", "KW_REGR_R2", "KW_REGR_SLOPE", "KW_REGR_SXX", 
        "KW_REGR_SXY", "KW_REGR_SYY", "KW_REPEAT", "KW_REVERSE", "KW_ROUND", 
        "KW_RPAD", "KW_RTRIM", "KW_SENTENCES", "KW_SHA1", "KW_SHA2", "KW_SHIFTLEFT", 
        "KW_SHIFTRIGHT", "KW_SHIFTRIGHTUNSIGNED", "KW_SIGN", "KW_SIN", "KW_SIZE", 
        "KW_SORT_ARRAY", "KW_SOUNDEX", "KW_SPACE", "KW_SPLIT", "KW_SQRT", 
        "KW_STACK", "KW_STDDEV_POP", "KW_STDDEV_SAMP", "KW_STR_TO_MAP", 
        "KW_SUBSTR", "KW_SUBSTRING_INDEX", "KW_SUM", "KW_SURROGATE_KEY", 
        "KW_TAN", "KW_TO_DATE", "KW_TO_UTC_TIMESTAMP", "KW_TRANSLATE", "KW_TRUNC", 
        "KW_UNBASE64", "KW_UNHEX", "KW_UNIX_TIMESTAMP", "KW_UPPER", "KW_VAR_POP", 
        "KW_VAR_SAMP", "KW_VARIANCE", "KW_VERSION", "KW_WEEKOFYEAR", "KW_WIDTH_BUCKET", 
        "KW_XPATH", "KW_XPATH_BOOLEAN", "KW_XPATH_DOUBLE", "KW_XPATH_FLOAT", 
        "KW_XPATH_INT", "KW_XPATH_LONG", "KW_XPATH_NUMBER", "KW_XPATH_SHORT", 
        "KW_XPATH_STRING", "KW_ROW_NUMBER", "DOT", "COLON", "COMMA", "SEMICOLON", 
        "LPAREN", "RPAREN", "LSQUARE", "RSQUARE", "LCURLY", "RCURLY", "EQUAL", 
        "EQUAL_NS", "NOTEQUAL", "LESSTHANOREQUALTO", "LESSTHAN", "GREATERTHANOREQUALTO", 
        "GREATERTHAN", "DIVIDE", "PLUS", "MINUS", "STAR", "MOD", "DIV", 
        "AMPERSAND", "TILDE", "BITWISEOR", "CONCATENATE", "BITWISEXOR", 
        "QUESTION", "DOLLAR", "StringLiteral", "CharSetLiteral", "IntegralLiteral", 
        "NumberLiteral", "ByteLengthLiteral", "Number", "Identifier", "CharSetName", 
        "WHITE_SPACE", "LINE_COMMENT", "QUERY_HINT", "SHOW_HINT", "HIDDEN_HINT"
    ];
    public static readonly ruleNames = [
        "program", "statement",
    ];

    public get grammarFileName(): string { return "HiveSplitParser.g4"; }
    public get literalNames(): (string | null)[] { return HiveSplitParser.literalNames; }
    public get symbolicNames(): (string | null)[] { return HiveSplitParser.symbolicNames; }
    public get ruleNames(): string[] { return HiveSplitParser.ruleNames; }
    public get serializedATN(): number[] { return HiveSplitParser._serializedATN; }

    protected createFailedPredicateException(predicate?: string, message?: string): antlr.FailedPredicateException {
        return new antlr.FailedPredicateException(this, predicate, message);
    }

    public constructor(input: antlr.TokenStream) {
        super(input);
        this.interpreter = new antlr.ParserATNSimulator(this, HiveSplitParser._ATN, HiveSplitParser.decisionsToDFA, new antlr.PredictionContextCache());
    }
    public program(): ProgramContext {
        let localContext = new ProgramContext(this.context, this.state);
        this.enterRule(localContext, 0, HiveSplitParser.RULE_program);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 7;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 4294967294) !== 0) || ((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & 4294967295) !== 0) || ((((_la - 64)) & ~0x1F) === 0 && ((1 << (_la - 64)) & 4294967295) !== 0) || ((((_la - 96)) & ~0x1F) === 0 && ((1 << (_la - 96)) & 4294967295) !== 0) || ((((_la - 128)) & ~0x1F) === 0 && ((1 << (_la - 128)) & 4294967295) !== 0) || ((((_la - 160)) & ~0x1F) === 0 && ((1 << (_la - 160)) & 4294967295) !== 0) || ((((_la - 192)) & ~0x1F) === 0 && ((1 << (_la - 192)) & 4294967295) !== 0) || ((((_la - 224)) & ~0x1F) === 0 && ((1 << (_la - 224)) & 4294967295) !== 0) || ((((_la - 256)) & ~0x1F) === 0 && ((1 << (_la - 256)) & 4294967295) !== 0) || ((((_la - 288)) & ~0x1F) === 0 && ((1 << (_la - 288)) & 4294967295) !== 0) || ((((_la - 320)) & ~0x1F) === 0 && ((1 << (_la - 320)) & 4294967295) !== 0) || ((((_la - 352)) & ~0x1F) === 0 && ((1 << (_la - 352)) & 4294967295) !== 0) || ((((_la - 384)) & ~0x1F) === 0 && ((1 << (_la - 384)) & 4294967295) !== 0) || ((((_la - 416)) & ~0x1F) === 0 && ((1 << (_la - 416)) & 4294967295) !== 0) || ((((_la - 448)) & ~0x1F) === 0 && ((1 << (_la - 448)) & 4294967295) !== 0) || ((((_la - 480)) & ~0x1F) === 0 && ((1 << (_la - 480)) & 4294967295) !== 0) || ((((_la - 512)) & ~0x1F) === 0 && ((1 << (_la - 512)) & 4294967295) !== 0) || ((((_la - 544)) & ~0x1F) === 0 && ((1 << (_la - 544)) & 4294967295) !== 0) || ((((_la - 576)) & ~0x1F) === 0 && ((1 << (_la - 576)) & 4194303) !== 0)) {
                {
                {
                this.state = 4;
                this.statement();
                }
                }
                this.state = 9;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 10;
            this.match(HiveSplitParser.EOF);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                localContext.exception = re;
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public statement(): StatementContext {
        let localContext = new StatementContext(this.context, this.state);
        this.enterRule(localContext, 2, HiveSplitParser.RULE_statement);
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 15;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 1, this.context);
            while (alternative !== 1 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1 + 1) {
                    {
                    {
                    this.state = 12;
                    this.matchWildcard();
                    }
                    }
                }
                this.state = 17;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 1, this.context);
            }
            this.state = 18;
            this.match(HiveSplitParser.SEMICOLON);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                localContext.exception = re;
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }

    public static readonly _serializedATN: number[] = [
        4,1,597,21,2,0,7,0,2,1,7,1,1,0,5,0,6,8,0,10,0,12,0,9,9,0,1,0,1,0,
        1,1,5,1,14,8,1,10,1,12,1,17,9,1,1,1,1,1,1,1,1,15,0,2,0,2,0,0,20,
        0,7,1,0,0,0,2,15,1,0,0,0,4,6,3,2,1,0,5,4,1,0,0,0,6,9,1,0,0,0,7,5,
        1,0,0,0,7,8,1,0,0,0,8,10,1,0,0,0,9,7,1,0,0,0,10,11,5,0,0,1,11,1,
        1,0,0,0,12,14,9,0,0,0,13,12,1,0,0,0,14,17,1,0,0,0,15,16,1,0,0,0,
        15,13,1,0,0,0,16,18,1,0,0,0,17,15,1,0,0,0,18,19,5,558,0,0,19,3,1,
        0,0,0,2,7,15
    ];

    private static __ATN: antlr.ATN;
    public static get _ATN(): antlr.ATN {
        if (!HiveSplitParser.__ATN) {
            HiveSplitParser.__ATN = new antlr.ATNDeserializer().deserialize(HiveSplitParser._serializedATN);
        }

        return HiveSplitParser.__ATN;
    }


    private static readonly vocabulary = new antlr.Vocabulary(HiveSplitParser.literalNames, HiveSplitParser.symbolicNames, []);

    public override get vocabulary(): antlr.Vocabulary {
        return HiveSplitParser.vocabulary;
    }

    private static readonly decisionsToDFA = HiveSplitParser._ATN.decisionToState.map( (ds: antlr.DecisionState, index: number) => new antlr.DFA(ds, index) );
}

export class ProgramContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public EOF(): antlr.TerminalNode {
        return this.getToken(HiveSplitParser.EOF, 0)!;
    }
    public statement(): StatementContext[];
    public statement(i: number): StatementContext | null;
    public statement(i?: number): StatementContext[] | StatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StatementContext);
        }

        return this.getRuleContext(i, StatementContext);
    }
    public override get ruleIndex(): number {
        return HiveSplitParser.RULE_program;
    }
    public override enterRule(listener: HiveSplitParserListener): void {
        if(listener.enterProgram) {
             listener.enterProgram(this);
        }
    }
    public override exitRule(listener: HiveSplitParserListener): void {
        if(listener.exitProgram) {
             listener.exitProgram(this);
        }
    }
    public override accept<Result>(visitor: HiveSplitParserVisitor<Result>): Result | null {
        if (visitor.visitProgram) {
            return visitor.visitProgram(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public SEMICOLON(): antlr.TerminalNode {
        return this.getToken(HiveSplitParser.SEMICOLON, 0)!;
    }
    public override get ruleIndex(): number {
        return HiveSplitParser.RULE_statement;
    }
    public override enterRule(listener: HiveSplitParserListener): void {
        if(listener.enterStatement) {
             listener.enterStatement(this);
        }
    }
    public override exitRule(listener: HiveSplitParserListener): void {
        if(listener.exitStatement) {
             listener.exitStatement(this);
        }
    }
    public override accept<Result>(visitor: HiveSplitParserVisitor<Result>): Result | null {
        if (visitor.visitStatement) {
            return visitor.visitStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
