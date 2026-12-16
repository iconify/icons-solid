import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/v/v7xhetbtz.css';
import '../../css/s/sdaucgb_l.css';
import '../../css/g/gcf1-dbpi.css';
import '../../css/n/n6p1puetj.css';
import '../../css/b/b99wgkb_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="v7xhetbtz wm-deco"/><path class="sdaucgb_l wm-deco"/><path class="gcf1-dbpi wm-k"/><path class="n6p1puetj wm-a"/><path class="b99wgkb_a wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sim-card-blueprint"} {...others} />);
}

export default Component;
