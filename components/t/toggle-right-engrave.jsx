import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mws2ajcub.css';
import '../../css/r/rffevhb9x.css';
import '../../css/c/c1j5p_bdj.css';
import '../../css/f/f0suxkgsl.css';
import '../../css/w/wm_ti5bmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="mws2ajcub wm-k"/><path class="rffevhb9x wm-shadow"/><path class="c1j5p_bdj wm-k"/><path class="f0suxkgsl wm-a"/><circle class="wm-a wm_ti5bmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:toggle-right-engrave"} {...others} />);
}

export default Component;
