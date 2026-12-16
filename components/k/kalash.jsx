import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mkcq16bwm.css';
import '../../css/t/tsonv62jy.css';
import '../../css/a/ahgwnacdc.css';
import '../../css/d/d0225c8dh.css';
import '../../css/e/eortntbul.css';
import '../../css/p/pzec6r86s.css';
import '../../css/m/mvntnwbfc.css';
import '../../css/j/j90p24jjm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="mkcq16bwm wm-a"/><path class="tsonv62jy wm-k"/><path class="ahgwnacdc"/><path class="d0225c8dh"/><path class="eortntbul"/><path class="pzec6r86s wm-shine"/><path class="mvntnwbfc wm-k"/><path class="j90p24jjm wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:kalash"} {...others} />);
}

export default Component;
