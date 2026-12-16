import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hr4a_acvp.css';
import '../../css/s/szsy1ybad.css';
import '../../css/a/ackyoobjh.css';
import '../../css/k/kl5ekmbrn.css';
import '../../css/j/j9oy1vl9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="hr4a_acvp"/><path class="szsy1ybad wm-shadow"/><path class="ackyoobjh"/><path class="kl5ekmbrn"/><path class="j9oy1vl9w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:plumbob-engrave"} {...others} />);
}

export default Component;
