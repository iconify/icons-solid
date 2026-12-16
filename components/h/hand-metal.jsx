import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ap5qx-j2v.css';
import '../../css/h/hpydr8frw.css';
import '../../css/p/p0eg-sxuc.css';
import '../../css/w/w9_5j6tdx.css';
import '../../css/t/tcn4p-byu.css';
import '../../css/t/tn78flbao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ap5qx-j2v wm-shadow"/><path class="hpydr8frw"/><path class="p0eg-sxuc"/><path class="w9_5j6tdx"/><path class="tcn4p-byu"/><path class="tn78flbao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:hand-metal"} {...others} />);
}

export default Component;
