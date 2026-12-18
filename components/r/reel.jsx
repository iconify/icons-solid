import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lv1wgwbon.css';
import '../../css/h/ha_gvac0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lv1wgwbon"/><path class="ha_gvac0t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:reel"} {...others} />);
}

export default Component;
