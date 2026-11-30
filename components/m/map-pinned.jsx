import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/y/ydmu0ba_h.css';
import '../../css/p/pnf23yekf.css';
import '../../css/x/x74wtsb8x.css';
import '../../css/e/e98qiwlng.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGdacPhc9a" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ydmu0ba_h"/></mask></defs><g mask="url(#SVGdacPhc9a)"><path class="pnf23yekf"/></g><path class="x74wtsb8x"/><path class="e98qiwlng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:map-pinned"} {...others} />);
}

export default Component;
