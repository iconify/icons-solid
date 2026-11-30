import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i97fndb8e.css';
import '../../css/d/d_lc19b6u.css';
import '../../css/q/q6wgrnbpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="i97fndb8e"/><path class="d_lc19b6u"/><path class="q6wgrnbpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:blood-bag"} {...others} />);
}

export default Component;
