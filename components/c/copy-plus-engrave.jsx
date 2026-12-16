import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/khxl3ebca.css';
import '../../css/x/x3ru08b-k.css';
import '../../css/e/egn7tzbhc.css';
import '../../css/c/c5b0y0tyz.css';
import '../../css/b/b5x9xi0bu.css';
import '../../css/p/pusl9jbgh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="khxl3ebca wm-k"/><path class="wm-a x3ru08b-k"/><path class="egn7tzbhc wm-shadow"/><path class="c5b0y0tyz wm-k"/><path class="b5x9xi0bu wm-a"/><path class="pusl9jbgh wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:copy-plus-engrave"} {...others} />);
}

export default Component;
