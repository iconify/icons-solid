import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w_nx4vmtn.css';
import '../../css/f/f3vs9u1xr.css';
import '../../css/h/hpr52o2fi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w_nx4vmtn"/><circle class="f3vs9u1xr"/><path class="hpr52o2fi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:teapot"} {...others} />);
}

export default Component;
