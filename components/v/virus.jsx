import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oe-v6jb4s.css';
import '../../css/n/nocot_8kp.css';
import '../../css/w/w04h3m2ae.css';
import '../../css/a/af6763buv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oe-v6jb4s"/><path class="nocot_8kp"/><path class="w04h3m2ae"/><path class="af6763buv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:virus"} {...others} />);
}

export default Component;
