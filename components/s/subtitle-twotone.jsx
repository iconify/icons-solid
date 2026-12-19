import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/c/cdpri2btx.css';
import '../../css/e/e8puu1biv.css';
import '../../css/c/c59_26rxs.css';
import '../../css/n/n28c2xbxo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="cdpri2btx"/><path class="e8puu1biv"/><path class="c59_26rxs"/><path class="n28c2xbxo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:subtitle-twotone"} {...others} />);
}

export default Component;
