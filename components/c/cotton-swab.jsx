import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y3dmn-jow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y3dmn-jow"/><line x1="8.25" x2="15.75" y1="15.75" y2="8.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cotton-swab"} {...others} />);
}

export default Component;
