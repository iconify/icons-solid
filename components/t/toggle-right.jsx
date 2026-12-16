import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/x1jwvzjfc.css';
import '../../css/t/t4ktc_b3k.css';
import '../../css/p/purb1f5fr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-k x1jwvzjfc"/><path class="t4ktc_b3k"/><path class="purb1f5fr wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:toggle-right"} {...others} />);
}

export default Component;
