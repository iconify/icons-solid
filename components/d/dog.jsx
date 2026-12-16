import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/isc99_d8g.css';
import '../../css/y/yo7s0xbdy.css';
import '../../css/d/dy4a90pqo.css';
import '../../css/z/zceccpzar.css';
import '../../css/t/ti2cc1oum.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="isc99_d8g"/><path class="wm-shine yo7s0xbdy"/><path class="dy4a90pqo wm-k"/><path class="wm-a zceccpzar"/><path class="ti2cc1oum wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:dog"} {...others} />);
}

export default Component;
