import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j-yvj9l3a.css';
import '../../css/h/htpbtxbks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j-yvj9l3a"/><path class="htpbtxbks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paperclip"} {...others} />);
}

export default Component;
