import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c70vv4bjr.css';
import '../../css/p/pmk2s84sr.css';
import '../../css/v/v6rnhib4f.css';
import '../../css/d/dreiirxjk.css';
import '../../css/m/mj6821biy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="c70vv4bjr"/><rect class="pmk2s84sr"/><line x1="12" x2="12" y1="13.75" y2="21"/><path class="v6rnhib4f"/><path class="dreiirxjk"/><path class="mj6821biy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dragonfly"} {...others} />);
}

export default Component;
