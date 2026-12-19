import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/seg7yc65s.css';
import '../../css/q/qzecz2u1u.css';
import '../../css/p/pf2vhcbyc.css';
import '../../css/i/im20-dciw.css';
import '../../css/i/ii2n4rbpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="seg7yc65s"/><path class="qzecz2u1u"/><path class="pf2vhcbyc"/><path class="im20-dciw"/><path class="ii2n4rbpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-broken"} {...others} />);
}

export default Component;
