import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qj3kt6bdj.css';
import '../../css/h/h1ter9mij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qj3kt6bdj"/><path class="h1ter9mij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-3-twotone"} {...others} />);
}

export default Component;
