import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ijt2sfnip.css';
import '../../css/a/armlwsbhk.css';
import '../../css/i/i7wtk8bir.css';
import '../../css/c/c5y7y5btm.css';
import '../../css/a/ah3kx_b3v.css';
import '../../css/f/fqgu-21dr.css';
import '../../css/n/nl7-3-bzo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ijt2sfnip"/><path class="armlwsbhk"/><path class="i7wtk8bir"/><path class="c5y7y5btm"/></g><path class="ah3kx_b3v"/><path class="fqgu-21dr"/><path class="nl7-3-bzo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-high-duotone"} {...others} />);
}

export default Component;
