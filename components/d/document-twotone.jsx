import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hckc23btm.css';
import '../../css/n/noyz8j3kg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hckc23btm"/><path class="noyz8j3kg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-twotone"} {...others} />);
}

export default Component;
