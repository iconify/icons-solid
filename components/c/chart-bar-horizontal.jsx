import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/q/q0vi-9eru.css';
import '../../css/m/m19kmtbbu.css';
import '../../css/n/nf5yp-bgy.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="q0vi-9eru"/><path class="m19kmtbbu wm-k"/><path class="nf5yp-bgy wm-a"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:chart-bar-horizontal"} {...others} />);
}

export default Component;
