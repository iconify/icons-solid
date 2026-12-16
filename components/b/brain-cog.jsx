import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zj1td1w5s.css';
import '../../css/j/jbx8ahbdi.css';
import '../../css/h/h-4419bzn.css';
import '../../css/x/xz-5jrbnz.css';
import '../../css/e/efk1w60tw.css';
import '../../css/x/xnx5tk3id.css';
import '../../css/m/mhizpgbpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="zj1td1w5s"/><path class="jbx8ahbdi wm-s"/><path class="h-4419bzn wm-shine"/><path class="wm-k xz-5jrbnz"/><path class="efk1w60tw wm-a"/><path class="wm-s xnx5tk3id"/><path class="mhizpgbpy wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:brain-cog"} {...others} />);
}

export default Component;
