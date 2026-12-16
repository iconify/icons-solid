import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hvn-kib4w.css';
import '../../css/q/qmzld_66v.css';
import '../../css/m/mmi-77tzp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="hvn-kib4w wm-k"/><path class="qmzld_66v wm-a"/><path class="mmi-77tzp wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:shuffle"} {...others} />);
}

export default Component;
