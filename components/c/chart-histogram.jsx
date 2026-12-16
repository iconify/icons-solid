import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uwu3ykbmy.css';
import '../../css/q/qlk9d4b7s.css';
import '../../css/w/wjp71k39u.css';
import '../../css/v/v-jhrjisn.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="uwu3ykbmy"/><path class="qlk9d4b7s wm-shine"/><path class="wjp71k39u wm-k"/><path class="v-jhrjisn wm-a"/><path class="i49wp7b0m wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:chart-histogram"} {...others} />);
}

export default Component;
