import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zkr9d1r6z.css';
import '../../css/j/jrm06fbmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zkr9d1r6z"/><rect class="jrm06fbmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:step-forward"} {...others} />);
}

export default Component;
