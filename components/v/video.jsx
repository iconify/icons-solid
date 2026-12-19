import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lomiqkblr.css';
import '../../css/g/gor8febhn.css';
import '../../css/q/q0c4ilbce.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lomiqkblr"/><path class="gor8febhn"/><path class="q0c4ilbce"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video"} {...others} />);
}

export default Component;
