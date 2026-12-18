import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y96skpwcc.css';
import '../../css/y/yp8y6fbuf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="y96skpwcc"/><line x1="3.5" x2="20.5" y1="20.75" y2="20.75"/><path class="yp8y6fbuf"/><line x1="8" x2="13" y1="12.25" y2="14.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:exercise-bike"} {...others} />);
}

export default Component;
