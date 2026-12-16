import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/bndervb2u.css';
import '../../css/c/cehf_6bid.css';
import '../../css/t/tf8lsd-vf.css';
import '../../css/j/j62xxgpvs.css';
import '../../css/n/nh27yvbeu.css';
import '../../css/p/pwpumpbsh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="bndervb2u wm-deco"/><path class="cehf_6bid wm-deco"/><path class="tf8lsd-vf wm-deco"/><path class="j62xxgpvs wm-k"/><path class="nh27yvbeu wm-a"/><path class="pwpumpbsh wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:elephant-blueprint"} {...others} />);
}

export default Component;
