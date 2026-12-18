import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w5z-n69gu.css';
import '../../css/p/p0gi_0bew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w5z-n69gu"/><path class="p0gi_0bew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sticky-note"} {...others} />);
}

export default Component;
