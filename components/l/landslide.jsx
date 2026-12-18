import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kruc0jbiv.css';
import '../../css/j/jqfhu4y-k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kruc0jbiv"/><path class="jqfhu4y-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:landslide"} {...others} />);
}

export default Component;
