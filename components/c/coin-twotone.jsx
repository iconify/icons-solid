import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mka2hxb3d.css';
import '../../css/p/pu565ttxl.css';
import '../../css/b/b9_8h6boy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mka2hxb3d"/><path class="pu565ttxl"/><path class="b9_8h6boy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coin-twotone"} {...others} />);
}

export default Component;
