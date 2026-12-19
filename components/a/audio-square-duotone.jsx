import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/w/w7rhtxhjn.css';
import '../../css/u/ub1f--b6c.css';
import '../../css/x/x8ct2jbnd.css';
import '../../css/i/iqeeq-bmm.css';
import '../../css/p/pxrqsybld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="w7rhtxhjn"/></g><path class="ub1f--b6c"/><path class="x8ct2jbnd"/><path class="iqeeq-bmm"/><path class="pxrqsybld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:audio-square-duotone"} {...others} />);
}

export default Component;
