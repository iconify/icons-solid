import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/vcb-08bpw.css';
import '../../css/a/a84n_d9ln.css';
import '../../css/v/vjmuq2bej.css';
import '../../css/a/a5jzhutmn.css';
import '../../css/h/hslg7-tvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="vcb-08bpw wm-shadow"/><path class="a84n_d9ln"/><path class="vjmuq2bej"/><path class="a5jzhutmn"/><path class="hslg7-tvf wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:sleigh"} {...others} />);
}

export default Component;
