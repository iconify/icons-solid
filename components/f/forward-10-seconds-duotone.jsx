import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b9ev3kb4n.css';
import '../../css/k/kf861cbkw.css';
import '../../css/x/xfb3r5usd.css';
import '../../css/v/v06wws4gt.css';
import '../../css/n/n6_rrqi1e.css';
import '../../css/o/o0anv2bub.css';
import '../../css/g/gas6akbxw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b9ev3kb4n"/><path class="kf861cbkw"/><path class="xfb3r5usd"/></g><path class="v06wws4gt"/><path class="n6_rrqi1e"/><path class="o0anv2bub"/><path class="gas6akbxw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-10-seconds-duotone"} {...others} />);
}

export default Component;
