import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9iyilb9a.css';
import '../../css/v/vrrvg_b0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y9iyilb9a"/><path class="vrrvg_b0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home"} {...others} />);
}

export default Component;
