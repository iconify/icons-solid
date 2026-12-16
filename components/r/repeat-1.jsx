import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vk_r5n6dy.css';
import '../../css/z/zhtet0bmw.css';
import '../../css/m/m0a0urbfs.css';
import '../../css/d/dzy1jh2jq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="vk_r5n6dy wm-k"/><path class="wm-a zhtet0bmw"/><path class="m0a0urbfs wm-s"/><path class="dzy1jh2jq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:repeat-1"} {...others} />);
}

export default Component;
