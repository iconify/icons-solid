import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cbmi5lcmf.css';
import '../../css/q/qnuxru5vw.css';
import '../../css/o/oog5-uwbe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cbmi5lcmf"/><path class="qnuxru5vw"/><path class="oog5-uwbe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:teacher-twotone"} {...others} />);
}

export default Component;
