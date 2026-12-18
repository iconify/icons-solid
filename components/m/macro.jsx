import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fz9on2bwt.css';
import '../../css/b/b4gmjacvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fz9on2bwt"/><line x1="12" x2="12" y1="14" y2="21"/><path class="b4gmjacvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:macro"} {...others} />);
}

export default Component;
