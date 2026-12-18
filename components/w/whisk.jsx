import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kca7nyaro.css';
import '../../css/p/pya8ewbrw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kca7nyaro"/><path class="pya8ewbrw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:whisk"} {...others} />);
}

export default Component;
