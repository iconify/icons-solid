import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mwzevv9vx.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vg_nk-z6h.css';
import '../../css/r/rb2ls8djc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mwzevv9vx secondary"/><g class="dt0cm9dhy primary"><path class="vg_nk-z6h"/><path class="rb2ls8djc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:reframe-duo"} {...others} />);
}

export default Component;
