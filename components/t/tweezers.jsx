import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xr3-07byd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xr3-07byd"/><line x1="12" x2="12" y1="18" y2="21.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tweezers"} {...others} />);
}

export default Component;
