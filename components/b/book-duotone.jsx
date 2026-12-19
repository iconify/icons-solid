import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tcyqilb3v.css';
import '../../css/r/rijjzbcry.css';
import '../../css/x/xlsmkfbjl.css';
import '../../css/k/k6go79thk.css';
import '../../css/v/vau2_sxeo.css';
import '../../css/r/rs0-z-9yf.css';
import '../../css/n/nj_wbjbwu.css';
import '../../css/z/zjp3qybrp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tcyqilb3v"/><path class="rijjzbcry"/><path class="xlsmkfbjl"/><path class="k6go79thk"/></g><path class="vau2_sxeo"/><path class="rs0-z-9yf"/><path class="nj_wbjbwu"/><path class="zjp3qybrp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-duotone"} {...others} />);
}

export default Component;
