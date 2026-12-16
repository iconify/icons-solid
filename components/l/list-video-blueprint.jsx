import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/k/k-4tu1b6t.css';
import '../../css/v/v17ui_igh.css';
import '../../css/n/n6b86jyea.css';
import '../../css/n/nkyj8fbhl.css';
import '../../css/x/x7q-0h59l.css';
import '../../css/t/t7xn9gbjz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="k-4tu1b6t wm-deco"/><path class="v17ui_igh wm-deco"/><path class="n6b86jyea wm-deco"/><path class="nkyj8fbhl wm-k"/><path class="wm-a x7q-0h59l"/><path class="t7xn9gbjz wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:list-video-blueprint"} {...others} />);
}

export default Component;
