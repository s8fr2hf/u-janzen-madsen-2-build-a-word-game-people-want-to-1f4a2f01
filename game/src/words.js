// The word list, the themes and the scoring: everything about which words count and what
// they are worth. The list is a few hundred common English words, 3 to 8 letters, plus every
// theme word; a word counts only if it is in this list.
import { KEY_COMBO_MIN, LENGTH_BONUS_PER_LETTER, LETTER_BAG, LETTER_VALUES, MIN_WORD, RACK_SIZE, THEME_BONUS } from './config.js';

export const WORDS = [
  'able', 'acid', 'acre', 'act', 'add', 'age', 'ago', 'agree', 'ahead', 'aid', 'aim', 'air', 'alarm', 'album',
  'alert', 'alike', 'alive', 'all', 'allow', 'alone', 'along', 'aloud', 'also', 'alter', 'always', 'amaze', 'amber',
  'among', 'ample', 'amuse', 'and', 'angel', 'anger', 'angle', 'angry', 'animal', 'answer', 'ant', 'antique', 'ape',
  'apart', 'apple', 'apply', 'april', 'apron', 'area', 'arena', 'argue', 'arise', 'arm', 'armor', 'army', 'around',
  'arrive', 'arrow', 'art', 'artist', 'ash', 'aside', 'ask', 'asleep', 'aspect', 'assume', 'atlas', 'atom', 'attach',
  'attack', 'attempt', 'attend', 'attract', 'august', 'aunt', 'author', 'autumn', 'avenue', 'average', 'avoid', 'awake',
  'award', 'aware', 'awful', 'baby', 'back', 'bacon', 'badge', 'bag', 'bake', 'balance', 'ball', 'band', 'bank', 'bar',
  'bare', 'bark', 'barn', 'base', 'basic', 'basil', 'basket', 'bass', 'bath', 'battle', 'bay', 'beach', 'beam', 'bean',
  'bear', 'beard', 'beast', 'beat', 'beauty', 'become', 'bed', 'bee', 'beef', 'beer', 'before', 'begin', 'behave',
  'behind', 'being', 'belief', 'bell', 'belong', 'below', 'belt', 'bench', 'bend', 'benefit', 'berry', 'beside',
  'best', 'bet', 'better', 'between', 'beyond', 'bid', 'big', 'bill', 'bird', 'birth', 'bit', 'bite', 'black',
  'blade', 'blame', 'blank', 'blast', 'blaze', 'blend', 'bless', 'blind', 'block', 'blood', 'bloom', 'blow', 'blue',
  'blues', 'board', 'boat', 'body', 'boil', 'bold', 'bolt', 'bomb', 'bond', 'bone', 'bonus', 'book', 'boost', 'boot',
  'border', 'born', 'borrow', 'boss', 'both', 'bottle', 'bottom', 'bought', 'bounce', 'bound', 'bowl', 'box', 'boy',
  'brain', 'branch', 'brand', 'brave', 'bread', 'break', 'breath', 'breeze', 'brick', 'bridge', 'brief', 'bright',
  'bring', 'broad', 'broke', 'bronze', 'brook', 'broom', 'brother', 'brown', 'brush', 'bubble', 'bucket', 'budget',
  'build', 'bulk', 'bullet', 'bunch', 'burden', 'burn', 'burst', 'bury', 'bus', 'bush', 'busy', 'but', 'butter',
  'button', 'buy', 'buyer', 'cable', 'cage', 'cake', 'call', 'calm', 'came', 'camera', 'camp', 'can', 'canal',
  'cancel', 'candle', 'candy', 'cap', 'capital', 'captain', 'car', 'card', 'care', 'career', 'careful', 'carpet',
  'carry', 'cart', 'case', 'cash', 'cast', 'castle', 'cat', 'catch', 'cause', 'cease', 'ceiling', 'cell', 'cent',
  'center', 'century', 'certain', 'chain', 'chair', 'chance', 'change', 'channel', 'chapter', 'charge', 'chart',
  'chase', 'cheap', 'check', 'cheese', 'chef', 'chest', 'chicken', 'chief', 'child', 'chip', 'choice', 'choose',
  'chorus', 'church', 'circle', 'citizen', 'city', 'civil', 'claim', 'class', 'clean', 'clear', 'clerk', 'clever',
  'click', 'client', 'climate', 'climb', 'clock', 'close', 'cloth', 'cloud', 'club', 'coach', 'coal', 'coast', 'coat',
  'code', 'coffee', 'coin', 'cold', 'collect', 'college', 'color', 'column', 'combine', 'come', 'comfort', 'comic',
  'command', 'comment', 'common', 'company', 'compare', 'complete', 'complex', 'compose', 'computer', 'concept',
  'concern', 'concert', 'condition', 'conduct', 'confirm', 'connect', 'consider', 'consist', 'constant', 'contact',
  'contain', 'content', 'contest', 'context', 'control', 'cook', 'cool', 'copy', 'core', 'corn', 'corner', 'correct',
  'cost', 'cotton', 'could', 'count', 'county', 'couple', 'course', 'court', 'cover', 'crack', 'craft', 'crash',
  'crazy', 'cream', 'create', 'credit', 'crew', 'crime', 'crisis', 'crisp', 'critic', 'crop', 'cross', 'crowd',
  'crown', 'crucial', 'cruel', 'crush', 'cry', 'culture', 'cup', 'cure', 'curious', 'current', 'curtain', 'curve',
  'custom', 'cut', 'cycle', 'dad', 'daily', 'damage', 'dance', 'danger', 'dark', 'data', 'date', 'daughter', 'dawn',
  'day', 'dead', 'deal', 'dear', 'death', 'debate', 'debt', 'decade', 'decide', 'deep', 'deer', 'defeat', 'defend',
  'define', 'degree', 'delay', 'deliver', 'demand', 'deny', 'depart', 'depend', 'deposit', 'depth', 'derive',
  'describe', 'desert', 'design', 'desire', 'desk', 'despite', 'detail', 'detect', 'develop', 'device', 'devote',
  'diagram', 'dialog', 'diamond', 'diary', 'die', 'diet', 'differ', 'dig', 'digital', 'dinner', 'direct', 'dirt',
  'dirty', 'discover', 'discuss', 'disease', 'dish', 'dismiss', 'display', 'distance', 'distinct', 'district',
  'divide', 'dive', 'do', 'doctor', 'dog', 'dollar', 'door', 'dose', 'dot', 'double', 'doubt', 'down', 'dozen', 'drag',
  'drama', 'draw', 'dream', 'dress', 'drift', 'drill', 'drink', 'drive', 'drop', 'drum', 'dry', 'duck', 'due',
  'dull', 'dump', 'dust', 'duty', 'each', 'eager', 'eagle', 'ear', 'early', 'earn', 'earth', 'ease', 'east', 'easy',
  'eat', 'echo', 'economy', 'edge', 'edit', 'educate', 'effect', 'effort', 'egg', 'either', 'elbow', 'elder',
  'elect', 'element', 'elite', 'else', 'email', 'embrace', 'emerge', 'emotion', 'employ', 'empty', 'enable', 'end',
  'enemy', 'energy', 'engage', 'engine', 'enjoy', 'enough', 'ensure', 'enter', 'entire', 'entry', 'equal', 'equip',
  'era', 'error', 'escape', 'essay', 'estate', 'estimate', 'ethics', 'even', 'evening', 'event', 'every', 'evidence',
  'evil', 'exact', 'exam', 'example', 'exceed', 'except', 'exchange', 'excite', 'excuse', 'exercise', 'exist',
  'exit', 'expand', 'expect', 'expense', 'expert', 'explain', 'explode', 'explore', 'export', 'express', 'extend',
  'extra', 'eye', 'face', 'fact', 'factor', 'fail', 'fair', 'faith', 'fall', 'false', 'fame', 'family', 'famous',
  'fan', 'fancy', 'far', 'farm', 'fashion', 'fast', 'fat', 'fate', 'father', 'fault', 'favor', 'fear', 'feather',
  'feature', 'fee', 'feed', 'feel', 'fellow', 'fence', 'few', 'fiction', 'field', 'fierce', 'fight', 'figure',
  'file', 'fill', 'film', 'final', 'finance', 'find', 'fine', 'finger', 'finish', 'fire', 'firm', 'first', 'fish',
  'fit', 'fix', 'flag', 'flame', 'flash', 'flat', 'flavor', 'flee', 'fleet', 'flesh', 'flight', 'float', 'flood',
  'floor', 'flour', 'flow', 'flower', 'flu', 'fluid', 'flute', 'fly', 'focus', 'fog', 'fold', 'folk', 'follow',
  'food', 'fool', 'foot', 'for', 'force', 'forest', 'forget', 'fork', 'form', 'former', 'forth', 'fortune',
  'forward', 'found', 'four', 'frame', 'free', 'freeze', 'fresh', 'friend', 'frog', 'from', 'front', 'frost',
  'fruit', 'fuel', 'full', 'fun', 'fund', 'funny', 'fur', 'future', 'gain', 'galaxy', 'game', 'gap', 'garden', 'gas',
  'gate', 'gather', 'gear', 'gem', 'general', 'gentle', 'get', 'ghost', 'giant', 'gift', 'girl', 'give', 'glad',
  'glass', 'gleam', 'glide', 'global', 'glory', 'glove', 'glow', 'glue', 'goal', 'goat', 'god', 'gold', 'golf',
  'good', 'got', 'govern', 'grab', 'grace', 'grade', 'grain', 'grand', 'grant', 'grape', 'graph', 'grasp', 'grass',
  'grateful', 'grave', 'gray', 'great', 'green', 'greet', 'grid', 'grief', 'grin', 'grip', 'grocery', 'ground',
  'group', 'grow', 'growth', 'guard', 'guess', 'guest', 'guide', 'guilt', 'guitar', 'gun', 'guy', 'habit', 'hail',
  'hair', 'half', 'hall', 'hand', 'handle', 'hang', 'happen', 'happy', 'hard', 'harm', 'harvest', 'hat', 'hate',
  'have', 'hawk', 'hay', 'head', 'heal', 'health', 'hear', 'heart', 'heat', 'heaven', 'heavy', 'height', 'hello',
  'help', 'hen', 'her', 'hero', 'hers', 'hey', 'hidden', 'high', 'hill', 'hint', 'hip', 'hire', 'his', 'history',
  'hit', 'hobby', 'hold', 'hole', 'holiday', 'hollow', 'holy', 'home', 'honest', 'honey', 'honor', 'hope', 'horizon',
  'horn', 'horse', 'hospital', 'host', 'hot', 'hotel', 'hour', 'house', 'how', 'huge', 'hum', 'human', 'humor',
  'hunt', 'hurry', 'hurt', 'husband', 'hut', 'ice', 'idea', 'ideal', 'identify', 'idle', 'if', 'ignore', 'ill',
  'image', 'imagine', 'impact', 'imply', 'import', 'improve', 'in', 'inch', 'include', 'income', 'indeed', 'index',
  'indicate', 'indoor', 'industry', 'infant', 'info', 'initial', 'injury', 'inner', 'input', 'insect', 'inside',
  'insight', 'insist', 'inspire', 'install', 'instance', 'instead', 'instrument', 'insult', 'intact', 'intake',
  'integer', 'intend', 'intense', 'interest', 'internal', 'internet', 'interpret', 'interrupt', 'interview', 'into',
  'introduce', 'invent', 'invest', 'invite', 'involve', 'iron', 'island', 'issue', 'it', 'item', 'its', 'itself',
  'jacket', 'jam', 'january', 'jar', 'jaw', 'jazz', 'jeans', 'jet', 'jewel', 'job', 'join', 'joint', 'joke',
  'journal', 'journey', 'joy', 'judge', 'juice', 'july', 'jump', 'june', 'junior', 'just', 'keen', 'keep', 'key',
  'kick', 'kid', 'kill', 'kind', 'king', 'kiss', 'kit', 'kitchen', 'knee', 'knife', 'knock', 'know', 'lab', 'label',
  'labor', 'lack', 'ladder', 'lady', 'lake', 'lamp', 'land', 'lane', 'language', 'lap', 'large', 'last', 'late',
  'laugh', 'launch', 'law', 'lawn', 'layer', 'lazy', 'lead', 'leaf', 'league', 'lean', 'learn', 'least', 'leather',
  'leave', 'lecture', 'left', 'leg', 'legal', 'lemon', 'lend', 'length', 'lens', 'less', 'lesson', 'let', 'letter',
  'level', 'liar', 'liberal', 'liberty', 'library', 'license', 'lid', 'lie', 'life', 'lift', 'light', 'like',
  'likely', 'limb', 'limit', 'line', 'link', 'lion', 'lip', 'liquid', 'list', 'listen', 'little', 'live', 'load',
  'loan', 'local', 'lock', 'log', 'logic', 'lonely', 'long', 'look', 'loose', 'lord', 'lose', 'loss', 'lost', 'lot',
  'loud', 'love', 'low', 'luck', 'lunch', 'lung', 'lyrics', 'machine', 'mad', 'magic', 'mail', 'main', 'major',
  'make', 'male', 'mall', 'man', 'manage', 'manner', 'manual', 'many', 'map', 'march', 'mark', 'market', 'marriage',
  'marry', 'mars', 'mass', 'master', 'match', 'mate', 'math', 'matter', 'may', 'maybe', 'mayor', 'meal', 'mean',
  'measure', 'meat', 'media', 'meet', 'melody', 'melt', 'member', 'memory', 'mental', 'mention', 'menu', 'mercy',
  'mere', 'merit', 'mess', 'metal', 'meteor', 'meter', 'method', 'middle', 'might', 'mild', 'mile', 'milk', 'mill',
  'mind', 'mine', 'minor', 'mint', 'minute', 'mirror', 'miss', 'mist', 'mistake', 'mix', 'mode', 'model', 'modern',
  'modest', 'mom', 'moment', 'money', 'monitor', 'month', 'mood', 'moon', 'moral', 'more', 'morning', 'mortgage',
  'most', 'mother', 'motion', 'motor', 'mount', 'mouse', 'mouth', 'move', 'movie', 'much', 'multiple', 'muscle',
  'museum', 'music', 'must', 'mutual', 'my', 'myself', 'nail', 'name', 'narrow', 'nation', 'native', 'nature',
  'near', 'nearly', 'neat', 'neck', 'need', 'needle', 'negative', 'neighbor', 'neither', 'nerve', 'nest', 'net',
  'network', 'neutral', 'never', 'new', 'news', 'next', 'nice', 'night', 'nine', 'no', 'noble', 'nobody', 'nod',
  'noise', 'none', 'nor', 'normal', 'north', 'nose', 'note', 'nothing', 'notice', 'notion', 'novel', 'now',
  'nuclear', 'number', 'nurse', 'nut', 'oak', 'obey', 'object', 'oblige', 'observe', 'obtain', 'obvious',
  'occasion', 'occupy', 'occur', 'ocean', 'odd', 'of', 'off', 'offer', 'office', 'often', 'oh', 'oil', 'old', 'on',
  'once', 'one', 'only', 'onto', 'open', 'opera', 'opinion', 'oppose', 'option', 'or', 'orange', 'orbit', 'order',
  'organ', 'origin', 'other', 'our', 'out', 'outer', 'output', 'outside', 'over', 'owe', 'own', 'pace', 'pack',
  'page', 'pain', 'paint', 'pair', 'palace', 'pale', 'pan', 'panel', 'panic', 'paper', 'parade', 'parent', 'park',
  'part', 'party', 'pass', 'past', 'pasta', 'path', 'patient', 'pattern', 'pause', 'pay', 'pea', 'peace', 'peach',
  'peak', 'peanut', 'pear', 'pearl', 'pedal', 'pen', 'pencil', 'people', 'pepper', 'per', 'perfect', 'perform',
  'perhaps', 'period', 'permit', 'person', 'pet', 'phase', 'phone', 'photo', 'phrase', 'physical', 'piano', 'pick',
  'picture', 'piece', 'pig', 'pile', 'pilot', 'pin', 'pink', 'pipe', 'pitch', 'place', 'plain', 'plan', 'plane',
  'planet', 'plant', 'plastic', 'plate', 'play', 'please', 'plenty', 'plot', 'plum', 'plus', 'pocket', 'poem',
  'poet', 'point', 'polar', 'police', 'policy', 'pond', 'pool', 'poor', 'pop', 'popular', 'port', 'pose',
  'position', 'positive', 'possible', 'post', 'pot', 'potato', 'pound', 'pour', 'powder', 'power', 'praise', 'pray',
  'precise', 'predict', 'prefer', 'prepare', 'present', 'president', 'press', 'pressure', 'pretty', 'prevent',
  'price', 'pride', 'priest', 'prime', 'print', 'prior', 'prison', 'private', 'prize', 'probably', 'problem',
  'proceed', 'process', 'produce', 'product', 'profile', 'profit', 'program', 'project', 'promise', 'prompt',
  'proof', 'proper', 'propose', 'prospect', 'protect', 'proud', 'prove', 'provide', 'public', 'pull', 'pulse',
  'pump', 'punch', 'pupil', 'pure', 'purple', 'purpose', 'pursue', 'push', 'put', 'puzzle', 'quality', 'quarter',
  'queen', 'question', 'quick', 'quiet', 'quit', 'quite', 'race', 'radio', 'rail', 'rain', 'rainbow', 'raise',
  'range', 'rank', 'rapid', 'rare', 'rate', 'rather', 'raw', 'reach', 'react', 'read', 'ready', 'real', 'realm',
  'reason', 'rebel', 'recall', 'receive', 'recent', 'recipe', 'record', 'red', 'reduce', 'refer', 'reflect',
  'reform', 'refuse', 'regard', 'region', 'regret', 'regular', 'relate', 'relax', 'release', 'relief', 'rely',
  'remain', 'remark', 'remember', 'remind', 'remote', 'remove', 'rent', 'repair', 'repeat', 'replace', 'reply',
  'report', 'represent', 'require', 'rescue', 'research', 'reserve', 'resist', 'resolve', 'resort', 'resource',
  'respect', 'respond', 'rest', 'result', 'retire', 'return', 'reveal', 'review', 'reward', 'rhythm', 'rice',
  'rich', 'ride', 'ridge', 'right', 'ring', 'rise', 'risk', 'river', 'road', 'roast', 'rock', 'rocket', 'role',
  'roll', 'roof', 'room', 'root', 'rope', 'rose', 'rough', 'round', 'route', 'royal', 'rub', 'rude', 'rug', 'rule',
  'run', 'rural', 'rush', 'sad', 'safe', 'sail', 'salad', 'sale', 'salt', 'same', 'sample', 'sand', 'sane', 'sat',
  'save', 'say', 'scale', 'scan', 'scar', 'scene', 'scheme', 'school', 'science', 'scope', 'score', 'scout',
  'scrap', 'screen', 'screw', 'script', 'sea', 'seal', 'search', 'season', 'seat', 'second', 'secret', 'section',
  'secure', 'see', 'seed', 'seek', 'seem', 'select', 'self', 'sell', 'send', 'senior', 'sense', 'sent', 'sentence',
  'separate', 'series', 'serve', 'set', 'settle', 'seven', 'several', 'severe', 'shade', 'shadow', 'shake', 'shall',
  'shame', 'shape', 'share', 'shark', 'sharp', 'she', 'sheep', 'sheet', 'shelf', 'shell', 'shift', 'shine', 'ship',
  'shirt', 'shock', 'shoe', 'shoot', 'shop', 'shore', 'short', 'shot', 'should', 'shoulder', 'shout', 'show',
  'shower', 'shut', 'shy', 'sick', 'side', 'sigh', 'sight', 'sign', 'signal', 'silent', 'silk', 'silly', 'silver',
  'similar', 'simple', 'since', 'sing', 'single', 'sink', 'sir', 'sister', 'sit', 'site', 'six', 'size', 'skate',
  'sketch', 'ski', 'skill', 'skin', 'skirt', 'sky', 'slave', 'sleep', 'slice', 'slide', 'slight', 'slim', 'slip',
  'slope', 'slow', 'small', 'smart', 'smell', 'smile', 'smoke', 'smooth', 'snake', 'snap', 'snow', 'so', 'soap',
  'soccer', 'social', 'sock', 'soda', 'sofa', 'soft', 'soil', 'solar', 'sold', 'sole', 'solid', 'solve', 'some',
  'son', 'song', 'soon', 'sorry', 'sort', 'soul', 'sound', 'soup', 'source', 'south', 'space', 'spare', 'spark',
  'speak', 'special', 'speed', 'spell', 'spend', 'sphere', 'spin', 'spirit', 'split', 'spoil', 'spoke', 'spoon',
  'sport', 'spot', 'spread', 'spring', 'square', 'stable', 'stage', 'stain', 'stair', 'stake', 'stand', 'star',
  'stare', 'start', 'state', 'station', 'stay', 'steady', 'steak', 'steal', 'steam', 'steel', 'steep', 'stem',
  'step', 'stick', 'still', 'sting', 'stir', 'stock', 'stomach', 'stone', 'stop', 'store', 'storm', 'story',
  'stove', 'straight', 'strange', 'straw', 'stream', 'street', 'stress', 'stretch', 'strict', 'strike', 'string',
  'strip', 'stroke', 'strong', 'struggle', 'student', 'studio', 'study', 'stuff', 'stupid', 'style', 'subject',
  'submit', 'such', 'sudden', 'suffer', 'sugar', 'suit', 'sum', 'summer', 'sun', 'super', 'supply', 'support',
  'suppose', 'sure', 'surface', 'surge', 'surprise', 'surround', 'survey', 'survive', 'suspect', 'sustain',
  'swap', 'swear', 'sweep', 'sweet', 'swim', 'swing', 'switch', 'symbol', 'symptom', 'system', 'table', 'tackle',
  'tail', 'take', 'tale', 'talk', 'tall', 'tank', 'tap', 'tape', 'target', 'task', 'taste', 'tax', 'tea', 'teach',
  'team', 'tear', 'tech', 'tell', 'tempo', 'ten', 'tend', 'tennis', 'tent', 'term', 'test', 'text', 'than', 'thank',
  'that', 'the', 'their', 'theme', 'then', 'theory', 'there', 'these', 'they', 'thick', 'thief', 'thin', 'thing',
  'think', 'third', 'this', 'those', 'though', 'thought', 'thousand', 'threat', 'three', 'throat', 'through',
  'throw', 'thumb', 'thunder', 'thus', 'ticket', 'tide', 'tie', 'tight', 'tile', 'till', 'time', 'tin', 'tiny',
  'tip', 'tire', 'title', 'to', 'toast', 'today', 'toe', 'together', 'toilet', 'token', 'told', 'tomato',
  'tomorrow', 'ton', 'tone', 'tongue', 'tonight', 'too', 'tool', 'tooth', 'top', 'topic', 'total', 'touch', 'tough',
  'tour', 'toward', 'towel', 'tower', 'town', 'toy', 'trace', 'track', 'trade', 'trail', 'train', 'trait',
  'transfer', 'trap', 'travel', 'tray', 'treat', 'tree', 'trend', 'trial', 'tribe', 'trick', 'trip', 'troop',
  'trouble', 'truck', 'true', 'trumpet', 'trust', 'truth', 'try', 'tube', 'tune', 'turn', 'twice', 'twin', 'two',
  'type', 'typical', 'ugly', 'ultimate', 'unable', 'uncle', 'under', 'undo', 'unfair', 'unfold', 'unhappy',
  'uniform', 'union', 'unique', 'unit', 'unite', 'unity', 'until', 'up', 'update', 'upon', 'upper', 'upset',
  'urban', 'urge', 'us', 'use', 'used', 'useful', 'user', 'usual', 'utility', 'vacant', 'valid', 'value', 'van',
  'various', 'vary', 'vast', 'vegetable', 'vehicle', 'venture', 'verb', 'verify', 'verse', 'version', 'very',
  'vessel', 'veteran', 'via', 'victim', 'victory', 'video', 'view', 'village', 'violin', 'virtual', 'virus',
  'visible', 'vision', 'visit', 'visual', 'vital', 'voice', 'volume', 'vote', 'wage', 'wait', 'wake', 'walk',
  'wall', 'want', 'war', 'warm', 'warn', 'wash', 'waste', 'watch', 'water', 'wave', 'way', 'weak', 'wealth',
  'weapon', 'wear', 'weather', 'weave', 'web', 'wedding', 'week', 'weird', 'welcome', 'well', 'west', 'wet',
  'whale', 'what', 'wheat', 'wheel', 'when', 'where', 'which', 'while', 'whip', 'whisper', 'white', 'who', 'whole',
  'whom', 'whose', 'why', 'wide', 'wife', 'wild', 'will', 'win', 'wind', 'window', 'wine', 'wing', 'winner',
  'winter', 'wipe', 'wire', 'wise', 'wish', 'with', 'within', 'without', 'witness', 'wolf', 'woman', 'wonder',
  'wood', 'wool', 'word', 'work', 'world', 'worry', 'worth', 'would', 'wound', 'wrap', 'write', 'wrong', 'yard',
  'year', 'yell', 'yellow', 'yes', 'yet', 'yield', 'you', 'young', 'your', 'youth', 'zero', 'zone',
  'oven', 'onion', 'garlic', 'fry', 'snack', 'sauce', 'grill', 'chop', 'dusk', 'comet', 'eclipse', 'surf', 'coral', 'splash', 'foam', 'harmony', 'chord', 'choir', 'rap',
];

export const WORD_SET = new Set(WORDS);

/** One theme per round: a clue and the words that earn the theme bonus. */
export const THEMES = [
  {
    name: 'KITCHEN',
    clue: 'things you cook with and eat',
    words: ['bread', 'butter', 'cheese', 'oven', 'stove', 'spoon', 'fork', 'knife', 'plate', 'bowl', 'toast',
      'honey', 'sugar', 'salt', 'pepper', 'onion', 'garlic', 'lemon', 'apple', 'grape', 'cake', 'soup', 'salad',
      'rice', 'pasta', 'cook', 'bake', 'fry', 'boil', 'taste', 'meal', 'dish', 'chef', 'recipe', 'dinner',
      'snack', 'cream', 'sauce', 'glass', 'peach', 'plum', 'corn', 'bean', 'mint', 'basil', 'roast', 'grill',
      'steam', 'slice', 'chop', 'stir', 'mix', 'pour'],
  },
  {
    name: 'SKY & WEATHER',
    clue: 'what hangs above you and falls from it',
    words: ['sun', 'moon', 'star', 'cloud', 'rain', 'snow', 'wind', 'storm', 'thunder', 'rainbow', 'night',
      'dawn', 'dusk', 'comet', 'planet', 'earth', 'mars', 'orbit', 'rocket', 'space', 'galaxy', 'meteor',
      'eclipse', 'breeze', 'fog', 'mist', 'hail', 'frost', 'light', 'dark', 'shine', 'glow', 'bright', 'blue',
      'cold', 'warm'],
  },
  {
    name: 'WATER',
    clue: 'seas, rivers and everything that swims or floats',
    words: ['sea', 'ocean', 'river', 'lake', 'pond', 'stream', 'wave', 'tide', 'surf', 'swim', 'dive', 'sail',
      'boat', 'ship', 'fish', 'shark', 'whale', 'coral', 'sand', 'beach', 'shell', 'pearl', 'drop', 'splash',
      'bubble', 'foam', 'deep', 'salt', 'flood', 'ice', 'steam', 'mist', 'pool', 'bath', 'wash', 'wet', 'flow',
      'sink', 'float', 'storm', 'rain'],
  },
  {
    name: 'MUSIC',
    clue: 'sounds, songs and the things that make them',
    words: ['song', 'tune', 'beat', 'rhythm', 'melody', 'harmony', 'note', 'chord', 'piano', 'guitar', 'violin',
      'drum', 'flute', 'trumpet', 'horn', 'bell', 'sing', 'hum', 'dance', 'band', 'choir', 'concert', 'stage',
      'radio', 'voice', 'sound', 'loud', 'soft', 'jazz', 'rock', 'blues', 'folk', 'pop', 'rap', 'opera', 'tempo',
      'pitch', 'bass', 'verse', 'chorus', 'lyrics', 'album', 'record', 'play', 'listen'],
  },
];

/**
 * A rack of letters: draw from the weighted bag, then swap two tiles in for the key letter so
 * the round's rule can always be met.
 */
export function makeRack(random, keyLetter) {
  const bag = LETTER_BAG.split('');
  const rack = [];
  for (let index = 0; index < RACK_SIZE; index += 1) {
    const pick = Math.floor(random() * bag.length);
    rack.push(bag.splice(pick, 1)[0]);
  }
  rack[Math.floor(random() * RACK_SIZE)] = keyLetter;
  rack[Math.floor(random() * RACK_SIZE)] = keyLetter;
  return rack;
}

/** True when `word` can be spelled with the rack's tiles, each tile used once. */
export function canSpell(word, rack) {
  const left = rack.slice();
  for (const letter of word) {
    const at = left.indexOf(letter);
    if (at === -1) return false;
    left.splice(at, 1);
  }
  return true;
}

/** Score a word: letter values plus a length bonus, doubled when the key letter appears twice. */
export function scoreWord(word, keyLetter, themeWords) {
  let points = 0;
  let keyCount = 0;
  for (const letter of word) {
    points += LETTER_VALUES[letter] ?? 1;
    if (letter === keyLetter) keyCount += 1;
  }
  points += Math.max(0, word.length - MIN_WORD) * LENGTH_BONUS_PER_LETTER;
  const tags = [];
  if (keyCount >= KEY_COMBO_MIN) {
    points *= 2;
    tags.push('KEY x2');
  }
  if (themeWords.has(word.toLowerCase())) {
    points += THEME_BONUS;
    tags.push('THEME +10');
  }
  return { points, tags };
}

/**
 * The words a player could still play from this rack, best first: what the screenshot
 * autopilot uses, and a fair picture of what a round offers.
 */
export function playableWords(rack, keyLetter) {
  const found = [];
  for (const word of WORDS) {
    if (word.length < MIN_WORD || !word.includes(keyLetter.toLowerCase())) continue;
    if (canSpell(word.toUpperCase(), rack)) found.push(word);
  }
  found.sort((a, b) => b.length - a.length || a.localeCompare(b));
  return found;
}
