import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vrqe1fbxi.css';
import '../../css/n/noyz8j3kg.css';
import '../../css/f/fhb68kkkc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vrqe1fbxi"/><path class="noyz8j3kg"/><path class="fhb68kkkc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-sketch-twotone"} {...others} />);
}

export default Component;
