import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/plb531jgb.css';
import '../../css/t/t--419wbt.css';
import '../../css/u/u70anxb1u.css';
import '../../css/d/dd4jqlbvr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="plb531jgb"/><path class="t--419wbt"/><path class="u70anxb1u"/><path class="dd4jqlbvr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-status-twotone"} {...others} />);
}

export default Component;
