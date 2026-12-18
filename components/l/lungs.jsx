import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rnzrzykyj.css';
import '../../css/u/u6nas5dnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rnzrzykyj"/><path class="u6nas5dnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lungs"} {...others} />);
}

export default Component;
