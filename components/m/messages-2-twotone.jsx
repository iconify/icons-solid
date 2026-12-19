import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r0h7ld3nw.css';
import '../../css/s/sqxxueb5v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r0h7ld3nw"/><path class="sqxxueb5v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-2-twotone"} {...others} />);
}

export default Component;
