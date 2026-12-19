import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v__e62xqi.css';
import '../../css/y/yel_1tu3x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v__e62xqi"/><path class="yel_1tu3x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:undo-twotone"} {...others} />);
}

export default Component;
