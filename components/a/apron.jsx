import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xxko20bii.css';
import '../../css/c/c86wj3bxr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xxko20bii"/><path class="c86wj3bxr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:apron"} {...others} />);
}

export default Component;
