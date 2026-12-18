import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h3od4wtjt.css';
import '../../css/p/pyw1v5b3l.css';
import '../../css/w/wz1khacuo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="h3od4wtjt"/><path class="pyw1v5b3l"/><line x1="6.5" x2="6.5" y1="18.5" y2="20.75"/><line x1="17.5" x2="17.5" y1="18.5" y2="20.75"/><path class="wz1khacuo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:generator"} {...others} />);
}

export default Component;
