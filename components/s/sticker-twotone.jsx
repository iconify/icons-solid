import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qu-3gvbop.css';
import '../../css/p/p0vj2u-ky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qu-3gvbop"/><path class="p0vj2u-ky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sticker-twotone"} {...others} />);
}

export default Component;
