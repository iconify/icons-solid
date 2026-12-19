import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/n/njjdvjfth.css';
import '../../css/f/fcryw8b-k.css';
import '../../css/p/paa_c5b4i.css';
import '../../css/v/vd-pg-qdg.css';
import '../../css/j/j5cz_-blh.css';
import '../../css/d/d8vzeudyu.css';
import '../../css/t/tt1vf6kte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="njjdvjfth"/><path class="fcryw8b-k"/><path class="paa_c5b4i"/><path class="vd-pg-qdg"/><path class="j5cz_-blh"/><path class="d8vzeudyu"/><path class="tt1vf6kte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-remove-2-broken"} {...others} />);
}

export default Component;
