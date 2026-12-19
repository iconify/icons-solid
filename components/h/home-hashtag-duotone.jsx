import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u4wweub7y.css';
import '../../css/x/xmtwfzb_p.css';
import '../../css/w/w1wco2b2i.css';
import '../../css/m/m2a2wybnh.css';
import '../../css/v/vmc9hu2gy.css';
import '../../css/v/vjr3pv_zo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u4wweub7y"/><path class="xmtwfzb_p"/></g><path class="w1wco2b2i"/><path class="m2a2wybnh"/><path class="vmc9hu2gy"/><path class="vjr3pv_zo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-hashtag-duotone"} {...others} />);
}

export default Component;
