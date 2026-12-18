import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/w/wg5rnjzkx.css';
import '../../css/s/s8237eb3c.css';
import '../../css/d/d1skldbat.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="wg5rnjzkx"/><path class="s8237eb3c"/><path class="d1skldbat"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:earn-apr"} {...others} />);
}

export default Component;
