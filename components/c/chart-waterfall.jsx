import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gp_8x1bzb.css';
import '../../css/c/com_qxfmn.css';
import '../../css/j/jgw-fubtm.css';
import '../../css/s/szbf8bc0t.css';
import '../../css/z/zd9vm-buv.css';
import '../../css/o/o8cdkyegc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="gp_8x1bzb"><path class="com_qxfmn"/><path class="jgw-fubtm"/><path class="szbf8bc0t"/><path class="zd9vm-buv"/><path class="o8cdkyegc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-waterfall"} {...others} />);
}

export default Component;
