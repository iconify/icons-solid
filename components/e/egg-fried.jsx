import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/e1bjg5buu.css';
import '../../css/x/xg7u2bcbr.css';
import '../../css/o/ogwopennl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="e1bjg5buu wm-k"/><path class="wm-a xg7u2bcbr"/><path class="ogwopennl wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:egg-fried"} {...others} />);
}

export default Component;
