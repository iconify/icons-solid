import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/e090zebhe.css';
import '../../css/t/tqqt4sfie.css';
import '../../css/l/l4eb2nngz.css';
import '../../css/s/s4guqebak.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="e090zebhe"/><path class="tqqt4sfie wm-shine"/><path class="l4eb2nngz wm-k"/><path class="s4guqebak wm-a"/><path class="i49wp7b0m wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:library"} {...others} />);
}

export default Component;
