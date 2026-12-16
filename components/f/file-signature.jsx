import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oa_g57bfw.css';
import '../../css/f/fnxglhe4u.css';
import '../../css/n/n4unkqb8p.css';
import '../../css/h/h3k7uvbpl.css';
import '../../css/f/fwbtkbd4b.css';
import '../../css/m/ma0jaf9ob.css';
import '../../css/a/aoggfidfd.css';
import '../../css/w/wovxrfbyh.css';
import '../../css/v/v2flb4ynw.css';
import '../../css/l/lm6ijjzal.css';
import '../../css/d/d4-y-bbgq.css';
import '../../css/v/vhy_mxbqf.css';
import '../../css/w/wddocfrcl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oa_g57bfw wm-shadow"/><path class="fnxglhe4u wm-k"/><path class="n4unkqb8p wm-k"/><path class="h3k7uvbpl wm-k"/><path class="fwbtkbd4b wm-k"/><path class="ma0jaf9ob wm-k"/><path class="aoggfidfd wm-shine"/><path class="wm-a wovxrfbyh"/><path class="v2flb4ynw wm-a"/><path class="lm6ijjzal wm-a"/><path class="d4-y-bbgq wm-a"/><path class="vhy_mxbqf wm-a"/><path class="wddocfrcl wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-luxe:file-signature"} {...others} />);
}

export default Component;
