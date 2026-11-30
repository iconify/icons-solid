import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k1-6c6b2q.css';
import '../../css/w/wjre_obue.css';
import '../../css/g/gm69nkbem.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="k1-6c6b2q"/><path class="wjre_obue"/><path class="gm69nkbem"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:monitor-stop"} {...others} />);
}

export default Component;
