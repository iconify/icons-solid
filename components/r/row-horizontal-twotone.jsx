import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g3n3j3b6z.css';
import '../../css/q/qei7dx2va.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g3n3j3b6z"/><path class="qei7dx2va"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:row-horizontal-twotone"} {...others} />);
}

export default Component;
