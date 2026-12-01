import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/blfu80b3i.css';
import '../../css/i/ijy7_-baq.css';
import '../../css/f/fdzqfbbpj.css';
import '../../css/k/kbee5hbtq.css';
import '../../css/h/hx1gn6b5l.css';
import '../../css/s/sqz_lqa-k.css';
import '../../css/r/r734xgsao.css';
import '../../css/o/oqiq4ebhx.css';
import '../../css/e/e6f4m6b5e.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="blfu80b3i"/><path class="ijy7_-baq"/><path class="fdzqfbbpj"/><path class="kbee5hbtq"/><path class="hx1gn6b5l"/><path class="sqz_lqa-k"/><path class="r734xgsao"/><path class="oqiq4ebhx"/><path class="e6f4m6b5e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:chocolatey"} {...others} />);
}

export default Component;
