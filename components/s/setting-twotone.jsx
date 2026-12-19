import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m92sxujxm.css';
import '../../css/c/cs347obbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m92sxujxm"/><path class="cs347obbs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-twotone"} {...others} />);
}

export default Component;
