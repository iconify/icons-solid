import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4i9t5bbj.css';
import '../../css/w/w9zfuptsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t4i9t5bbj"/><path class="w9zfuptsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pill-twotone"} {...others} />);
}

export default Component;
