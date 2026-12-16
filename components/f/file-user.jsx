import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nebsl6q1c.css';
import '../../css/u/ueaa0-b9p.css';
import '../../css/a/a691rsbeg.css';
import '../../css/q/qprbyywqw.css';
import '../../css/u/u7l_q6bhh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="nebsl6q1c wm-k"/><path class="ueaa0-b9p wm-shine"/><path class="a691rsbeg wm-shine"/><path class="qprbyywqw wm-shine"/><path class="u7l_q6bhh wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-lunar:file-user"} {...others} />);
}

export default Component;
