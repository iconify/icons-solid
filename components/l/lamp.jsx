import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xf2bidbwe.css';
import '../../css/t/tv37aqg9d.css';
import '../../css/q/qg-lstbma.css';
import '../../css/j/j_z5g9bdy.css';
import '../../css/s/socgp69xg.css';
import '../../css/n/nx3s8fbyj.css';
import '../../css/x/xbko9hb7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="xf2bidbwe"/><path class="tv37aqg9d"/><path class="qg-lstbma wm-shine"/><path class="j_z5g9bdy"/><path class="socgp69xg"/><path class="nx3s8fbyj"/><path class="wm-shine xbko9hb7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lamp"} {...others} />);
}

export default Component;
