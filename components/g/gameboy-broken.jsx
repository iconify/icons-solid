import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sl2hkogmw.css';
import '../../css/w/wn1o0eb6j.css';
import '../../css/u/udo30wbyd.css';
import '../../css/r/rtka_vbco.css';
import '../../css/v/vx4frnbzu.css';
import '../../css/j/js0fw2zoc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="sl2hkogmw"/><path class="wn1o0eb6j"/><path class="udo30wbyd"/><path class="rtka_vbco"/><path class="vx4frnbzu"/><path class="js0fw2zoc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gameboy-broken"} {...others} />);
}

export default Component;
