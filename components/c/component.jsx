import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/k/kk9_m-ztt.css';
import '../../css/w/wqkhn8b4r.css';
import '../../css/h/hhnmwyzzx.css';
import '../../css/w/wdxp_nb8k.css';
import '../../css/g/gaajym_ll.css';
import '../../css/z/zlku_oy4v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="kk9_m-ztt wm-shadow"/><path class="wm-shadow wqkhn8b4r"/><path class="hhnmwyzzx"/><path class="wdxp_nb8k"/><path class="gaajym_ll"/><path class="zlku_oy4v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:component"} {...others} />);
}

export default Component;
