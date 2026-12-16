import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/evedbgrrd.css';
import '../../css/w/w97lm6kqz.css';
import '../../css/u/uujj8oblf.css';
import '../../css/x/xcupeab0b.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="evedbgrrd"/><path class="w97lm6kqz wm-k"/><path class="uujj8oblf wm-a"/><path class="wm-s xcupeab0b"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:champagne-toast"} {...others} />);
}

export default Component;
