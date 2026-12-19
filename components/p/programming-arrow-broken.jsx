import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/po4ixjbcr.css';
import '../../css/l/lh6s62bie.css';
import '../../css/m/m2q4uo4lc.css';
import '../../css/i/ihflkcz_b.css';
import '../../css/x/xxme0bc9p.css';
import '../../css/x/xqdf08b9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="po4ixjbcr"/><path class="lh6s62bie"/><path class="m2q4uo4lc"/><path class="ihflkcz_b"/><path class="xxme0bc9p"/><path class="xqdf08b9n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:programming-arrow-broken"} {...others} />);
}

export default Component;
