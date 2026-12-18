import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/asmvu3amk.css';
import '../../css/h/h50ki8bra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="asmvu3amk"/><path class="h50ki8bra"/><line x1="3.5" x2="9" y1="15.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:motorcycle-helmet"} {...others} />);
}

export default Component;
