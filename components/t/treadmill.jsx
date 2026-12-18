import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dcxnzmcae.css';
import '../../css/j/jea47acsq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dcxnzmcae"/><path class="jea47acsq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:treadmill"} {...others} />);
}

export default Component;
