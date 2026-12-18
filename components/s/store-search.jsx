import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0dgs6bef.css';
import '../../css/s/s8d8nbcnr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o0dgs6bef"/><path class="s8d8nbcnr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:store-search"} {...others} />);
}

export default Component;
