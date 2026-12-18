import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fqanbiucn.css';
import '../../css/w/ws29-jb4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fqanbiucn"/><path class="ws29-jb4k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:kettlebell"} {...others} />);
}

export default Component;
