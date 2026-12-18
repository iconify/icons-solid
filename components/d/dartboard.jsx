import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/b/bqnk_rgzc.css';
import '../../css/d/d2-27pbrf.css';
import '../../css/c/c0jpaxbht.css';
import '../../css/p/p_0dn_b7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGPb6mmedW" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="bqnk_rgzc"/></mask></defs><g mask="url(#SVGPb6mmedW)"><path class="d2-27pbrf"/></g><g mask="url(#SVGPb6mmedW)"><path class="c0jpaxbht"/></g><path class="p_0dn_b7n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dartboard"} {...others} />);
}

export default Component;
