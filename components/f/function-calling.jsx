import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m3oy__u9j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m3oy__u9j"/><line x1="9" x2="14" y1="11" y2="11"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:function-calling"} {...others} />);
}

export default Component;
