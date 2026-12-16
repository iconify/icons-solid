import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/t/t0lfy1b8o.css';
import '../../css/a/a7bh-152p.css';
import '../../css/r/r4sm4sb7i.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="t0lfy1b8o"/><path class="a7bh-152p wm-k"/><path class="r4sm4sb7i wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:drafting-compass"} {...others} />);
}

export default Component;
