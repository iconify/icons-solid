import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/g/gprhjhbvh.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/x/xpdewob6q.css';
import '../../css/h/h-vi4fbem.css';
import '../../css/p/pw08_mgri.css';
import '../../css/i/iw49y4eyx.css';
import '../../css/q/qe6ivpbpt.css';
import '../../css/d/dmflb8bfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="gprhjhbvh wm-deco"/><path class="vze4wuf6n wm-deco"/><path class="wm-k xpdewob6q"/><path class="h-vi4fbem wm-a"/><path class="pw08_mgri wm-s"/><path class="iw49y4eyx wm-k"/><path class="qe6ivpbpt wm-a"/><path class="dmflb8bfq wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:image-down-blueprint"} {...others} />);
}

export default Component;
