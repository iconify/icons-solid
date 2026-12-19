import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/akf3r_bcx.css';
import '../../css/i/i2ol32bly.css';
import '../../css/b/b6xfebcrt.css';
import '../../css/t/tcgqx0bms.css';
import '../../css/l/lbui91ojq.css';
import '../../css/b/bokfcfbqa.css';
import '../../css/p/p2zh2ve-t.css';
import '../../css/j/julif7bib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="akf3r_bcx"/><path class="i2ol32bly"/><path class="b6xfebcrt"/></g><path class="tcgqx0bms"/><path class="lbui91ojq"/><path class="bokfcfbqa"/><path class="p2zh2ve-t"/><path class="julif7bib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-send-duotone"} {...others} />);
}

export default Component;
