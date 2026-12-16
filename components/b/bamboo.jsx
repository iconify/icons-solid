import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/na7bkccre.css';
import '../../css/i/iqqmi6kbh.css';
import '../../css/f/f1tk_djou.css';
import '../../css/e/e-3lyhbsx.css';
import '../../css/n/niibtgb3q.css';
import '../../css/e/e5_roxb3z.css';
import '../../css/x/x-o_o41ce.css';
import '../../css/y/y_51debsm.css';
import '../../css/h/hy_0gz0iu.css';
import '../../css/d/dyn7_2w_p.css';
import '../../css/u/uxzgpuber.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="na7bkccre wm-shadow"/><path class="iqqmi6kbh wm-deco"/><path class="f1tk_djou wm-deco"/><path class="e-3lyhbsx wm-deco"/><path class="niibtgb3q wm-deco"/><path class="e5_roxb3z wm-k"/><path class="wm-k x-o_o41ce"/><path class="wm-k y_51debsm"/><path class="hy_0gz0iu wm-k"/><path class="dyn7_2w_p wm-shine"/><path class="uxzgpuber wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:bamboo"} {...others} />);
}

export default Component;
