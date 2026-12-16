import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/xcc8_lj-e.css';
import '../../css/m/m68ec4e5d.css';
import '../../css/v/vw7qmmbwy.css';
import '../../css/m/mqu64zbwn.css';
import '../../css/p/pc5ypkb4e.css';
import '../../css/r/rax4hfblj.css';
import '../../css/r/rmr7d3b-p.css';
import '../../css/e/ebag5bbaf.css';
import '../../css/p/p9yl6xbud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco xcc8_lj-e"/><path class="m68ec4e5d wm-deco"/><path class="vw7qmmbwy wm-k"/><circle class="mqu64zbwn wm-k"/><circle class="pc5ypkb4e wm-k"/><path class="rax4hfblj wm-a"/><path class="rmr7d3b-p wm-k"/><circle class="ebag5bbaf wm-k"/><circle class="p9yl6xbud wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:rakhi-blueprint"} {...others} />);
}

export default Component;
