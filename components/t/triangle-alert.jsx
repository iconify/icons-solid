import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bb9grkbya.css';
import '../../css/l/ldcbbnbjk.css';
import '../../css/n/neyu_d6ni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bb9grkbya"/><path class="ldcbbnbjk"/><path class="neyu_d6ni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:triangle-alert"} {...others} />);
}

export default Component;
