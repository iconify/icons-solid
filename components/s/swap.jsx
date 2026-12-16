import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/aoj60cbyb.css';
import '../../css/e/ew_-dyn4i.css';
import '../../css/b/b572__8fz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="aoj60cbyb wm-k"/><path class="ew_-dyn4i wm-a"/><path class="b572__8fz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:swap"} {...others} />);
}

export default Component;
