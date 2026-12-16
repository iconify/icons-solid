import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wbgtpjsdg.css';
import '../../css/z/zdzxgw46l.css';
import '../../css/n/nfkw66b_b.css';
import '../../css/c/c175wzb3z.css';
import '../../css/u/ugf56ebyu.css';
import '../../css/y/yax8cjbmf.css';
import '../../css/y/yrerk5y-l.css';
import '../../css/c/c2s-o1pit.css';
import '../../css/q/qbp9mpbax.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wbgtpjsdg wm-shadow"/><path class="wm-a zdzxgw46l"/><path class="nfkw66b_b wm-k"/><path class="c175wzb3z wm-k"/><path class="ugf56ebyu wm-k"/><path class="wm-k yax8cjbmf"/><path class="wm-k yrerk5y-l"/><path class="c2s-o1pit wm-shine"/><path class="qbp9mpbax wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:whistle"} {...others} />);
}

export default Component;
