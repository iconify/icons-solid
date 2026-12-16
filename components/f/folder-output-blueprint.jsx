import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/h-g771b3s.css';
import '../../css/m/mif185bfu.css';
import '../../css/q/qmauy_88m.css';
import '../../css/b/bhh1egb6a.css';
import '../../css/v/va8r6-b-u.css';
import '../../css/b/bmyz9tb7o.css';
import '../../css/v/vmoli-bpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="h-g771b3s wm-deco"/><path class="mif185bfu wm-deco"/><path class="qmauy_88m wm-deco"/><path class="bhh1egb6a wm-k"/><path class="va8r6-b-u wm-a"/><path class="bmyz9tb7o wm-k"/><path class="vmoli-bpo wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-output-blueprint"} {...others} />);
}

export default Component;
