import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/g/gv7juki9o.css';
import '../../css/v/vyzn-pm5n.css';
import '../../css/z/zoy2tac1n.css';
import '../../css/v/vjnct-cga.css';
import '../../css/w/wq18ccwcm.css';
import '../../css/z/zw0fcobra.css';
import '../../css/l/lw-a-5bhg.css';
import '../../css/m/mnvehobyr.css';
import '../../css/f/f0pbx3u0j.css';
import '../../css/h/hs1fcud4y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="gv7juki9o"/><path class="vyzn-pm5n"/><path class="zoy2tac1n"/><path class="vjnct-cga"/><path class="wq18ccwcm"/><path class="zw0fcobra"/><path class="lw-a-5bhg"/><path class="mnvehobyr"/><path class="f0pbx3u0j"/><path class="hs1fcud4y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bug"} {...others} />);
}

export default Component;
