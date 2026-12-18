import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x1ob6mbwy.css';
import '../../css/l/l8mf0bcpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x1ob6mbwy"/><path class="l8mf0bcpz"/><line x1="17.41" x2="19.07" y1="5.47" y2="3.1"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:eggplant"} {...others} />);
}

export default Component;
