import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zj1kk3rzo.css';
import '../../css/z/zpzycnxuo.css';
import '../../css/w/wbkiefyxh.css';
import '../../css/n/n5_4kdraf.css';
import '../../css/p/p6g4mtbag.css';
import '../../css/p/pdqnsub1m.css';
import '../../css/t/t1t6dnb1b.css';
import '../../css/l/lops9bcsi.css';
import '../../css/x/xpgfwmbge.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="zj1kk3rzo"/><path class="zpzycnxuo"/><path class="wbkiefyxh"/><path class="n5_4kdraf wm-shine"/><path class="p6g4mtbag wm-k"/><path class="pdqnsub1m wm-a"/><path class="t1t6dnb1b"/><path class="lops9bcsi"/><path class="wm-shine xpgfwmbge"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:tractor"} {...others} />);
}

export default Component;
