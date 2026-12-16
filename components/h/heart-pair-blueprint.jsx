import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/t_c4e8buw.css';
import '../../css/u/ukjvipc-p.css';
import '../../css/x/xstxkc53y.css';
import '../../css/e/e9m5q-45e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="t_c4e8buw wm-deco"/><path class="ukjvipc-p wm-deco"/><path class="wm-k xstxkc53y"/><path class="e9m5q-45e wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:heart-pair-blueprint"} {...others} />);
}

export default Component;
