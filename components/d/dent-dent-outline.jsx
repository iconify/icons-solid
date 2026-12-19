import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/idb9hfmtv.css';
import '../../css/y/ybnad-8pw.css';
import '../../css/i/ixcml4bva.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="idb9hfmtv"/><path class="ybnad-8pw"/><path class="ixcml4bva"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dent-dent-outline"} {...others} />);
}

export default Component;
