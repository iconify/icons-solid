import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jzcfmxbdn.css';
import '../../css/z/zhaovdbik.css';
import '../../css/d/d8luqe1rf.css';
import '../../css/x/xyjvvk3qx.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jzcfmxbdn"/><path class="wm-shine zhaovdbik"/><path class="d8luqe1rf wm-k"/><path class="wm-a xyjvvk3qx"/><path class="klzcy0ogc wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cable"} {...others} />);
}

export default Component;
