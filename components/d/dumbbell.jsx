import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/e2rziqojw.css';
import '../../css/g/gh9uqgkmi.css';
import '../../css/h/hrb-b9b3w.css';
import '../../css/k/kd54qy6kn.css';
import '../../css/x/x7tp7-tfs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="e2rziqojw wm-shadow"/><path class="gh9uqgkmi wm-shadow"/><path class="hrb-b9b3w"/><path class="kd54qy6kn"/><path class="x7tp7-tfs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:dumbbell"} {...others} />);
}

export default Component;
