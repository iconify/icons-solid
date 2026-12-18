import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/ffzdkcc5f.css';
import '../../css/p/poj4nvbnl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ffzdkcc5f"/><path class="poj4nvbnl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:turn-slight-right"} {...others} />);
}

export default Component;
