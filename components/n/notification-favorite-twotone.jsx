import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/plb531jgb.css';
import '../../css/d/dd4jqlbvr.css';
import '../../css/g/giynaibux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="plb531jgb"/><path class="dd4jqlbvr"/><path class="giynaibux"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-favorite-twotone"} {...others} />);
}

export default Component;
