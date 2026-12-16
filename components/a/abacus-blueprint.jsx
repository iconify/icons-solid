import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/v/v3y_pjwzg.css';
import '../../css/x/xurpiib7h.css';
import '../../css/k/kn5pvxjgd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="v3y_pjwzg wm-deco"/><path class="wm-deco xurpiib7h"/><path class="kn5pvxjgd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:abacus-blueprint"} {...others} />);
}

export default Component;
