import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/lgataimzp.css';
import '../../css/t/tgf53nb1w.css';
import '../../css/c/cra71cb3k.css';
import '../../css/c/cq0y0pbyf.css';
import '../../css/h/hi9j8rbcz.css';
import '../../css/y/ygxji2bhx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="lgataimzp wm-k"/><path class="tgf53nb1w wm-deco"/><path class="cra71cb3k wm-k"/><path class="cq0y0pbyf wm-k"/><path class="hi9j8rbcz wm-shadow"/><path class="wm-shine ygxji2bhx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:file-user"} {...others} />);
}

export default Component;
