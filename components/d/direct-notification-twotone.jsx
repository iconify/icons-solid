import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i04rsq5nr.css';
import '../../css/p/plb531jgb.css';
import '../../css/d/dd4jqlbvr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i04rsq5nr"/><path class="plb531jgb"/><path class="dd4jqlbvr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-notification-twotone"} {...others} />);
}

export default Component;
