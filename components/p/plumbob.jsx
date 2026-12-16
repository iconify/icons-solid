import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/d/dn9x2eb4k.css';
import '../../css/q/qsdrpacqu.css';
import '../../css/o/okx1ambco.css';
import '../../css/d/dvmftlbhi.css';
import '../../css/k/kyx09abke.css';
import '../../css/d/d6m0c_a8h.css';
import '../../css/m/mhxhbxdki.css';
import '../../css/d/d2y3zjbwc.css';
import '../../css/d/d1bsxqbwq.css';
import '../../css/u/u24fgcb8x.css';
import '../../css/x/x_pdo7blm.css';
import '../../css/f/fibvk4bxl.css';
import '../../css/q/qm9zlmxzx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="dn9x2eb4k wm-shadow"/><path class="qsdrpacqu"/><path class="okx1ambco"/><path class="dvmftlbhi"/><path class="kyx09abke"/><path class="d6m0c_a8h"/><path class="mhxhbxdki"/><path class="d2y3zjbwc"/><path class="d1bsxqbwq"/><path class="u24fgcb8x wm-shine"/><path class="wm-shine x_pdo7blm"/><path class="fibvk4bxl wm-deco"/><path class="qm9zlmxzx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:plumbob"} {...others} />);
}

export default Component;
