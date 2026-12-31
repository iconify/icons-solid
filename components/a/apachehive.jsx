import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/whn4v8zzs.css';
import '../../css/u/uby849n9p.css';
import '../../css/b/bz_g3vbpu.css';
import '../../css/t/tudg30bpl.css';
import '../../css/i/iesls0b9h.css';
import '../../css/a/aalwcobkz.css';
import '../../css/s/skvp51b_d.css';
import '../../css/a/aklga4bkq.css';
import '../../css/s/scysc132u.css';
import '../../css/h/hu9sc5nub.css';
import '../../css/g/gpqv-rbmu.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="whn4v8zzs"/><path class="uby849n9p"/><path class="bz_g3vbpu"/><path class="tudg30bpl"/><path class="iesls0b9h"/><path class="aalwcobkz"/><path class="skvp51b_d"/><path class="aklga4bkq"/><path class="scysc132u"/><path class="hu9sc5nub"/><path class="gpqv-rbmu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:apachehive"} {...others} />);
}

export default Component;
