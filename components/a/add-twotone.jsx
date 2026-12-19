import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_w9sfx5o.css';
import '../../css/f/f__nic5ty.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b_w9sfx5o"/><path class="f__nic5ty"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:add-twotone"} {...others} />);
}

export default Component;
