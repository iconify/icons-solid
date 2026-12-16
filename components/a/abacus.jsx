import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/e/e259fubpd.css';
import '../../css/x/xrd43cbvf.css';
import '../../css/w/wfovsubaq.css';
import '../../css/w/wmyidjbcm.css';
import '../../css/b/bqjbo6bav.css';
import '../../css/q/qy43l3blb.css';
import '../../css/l/lyog9564r.css';
import '../../css/i/iifqig7rj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="e259fubpd wm-shadow"/><path class="xrd43cbvf"/><path class="wfovsubaq"/><path class="wmyidjbcm"/><path class="bqjbo6bav"/><path class="qy43l3blb"/><path class="lyog9564r wm-deco"/><path class="iifqig7rj wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:abacus"} {...others} />);
}

export default Component;
