import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/d84arobgu.css';
import '../../css/k/k82e0djgd.css';
import '../../css/w/wh14t4lwt.css';
import '../../css/q/qy4txydxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="d84arobgu"/><path class="k82e0djgd"/></g><path class="wh14t4lwt"/><path class="qy4txydxj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:js-duotone"} {...others} />);
}

export default Component;
