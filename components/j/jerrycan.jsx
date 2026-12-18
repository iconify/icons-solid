import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xk3a7cuol.css';
import '../../css/s/sw2cxf3ev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xk3a7cuol"/><line x1="16.75" x2="18.25" y1="9.25" y2="7.75"/><path class="sw2cxf3ev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:jerrycan"} {...others} />);
}

export default Component;
