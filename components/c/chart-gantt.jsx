import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/napi9kbkh.css';
import '../../css/y/yn9qncb9z.css';
import '../../css/c/cw1vkmbqi.css';
import '../../css/u/upqphql2z.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="napi9kbkh"/><path class="wm-shine yn9qncb9z"/><path class="cw1vkmbqi wm-k"/><path class="upqphql2z wm-a"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:chart-gantt"} {...others} />);
}

export default Component;
