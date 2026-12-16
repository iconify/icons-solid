import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cl9ykbcbu.css';
import '../../css/l/l8m18vbkv.css';
import '../../css/t/tiiy8kboq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cl9ykbcbu wm-k"/><path class="l8m18vbkv wm-a"/><path class="tiiy8kboq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:superscript"} {...others} />);
}

export default Component;
