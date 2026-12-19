import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/e/efsj_h13d.css';
import '../../css/n/nov93thmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="efsj_h13d"/><path class="nov93thmv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:instagram-twotone"} {...others} />);
}

export default Component;
