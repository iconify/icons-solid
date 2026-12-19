import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i30n-83vm.css';
import '../../css/p/pb9_fv62e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i30n-83vm"/><path class="pb9_fv62e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-2-2-twotone"} {...others} />);
}

export default Component;
