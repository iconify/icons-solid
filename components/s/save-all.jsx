import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x8d2h1bpl.css';
import '../../css/t/teouxhbvr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x8d2h1bpl"/><path class="teouxhbvr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:save-all"} {...others} />);
}

export default Component;
