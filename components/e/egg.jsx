import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/l/lbafj_b8b.css';
import '../../css/l/llgyg8b3f.css';
import '../../css/b/bltolmb0y.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG50Vrzb6I" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="lbafj_b8b"/></mask></defs><g mask="url(#SVG50Vrzb6I)"><path class="llgyg8b3f"/></g><path class="bltolmb0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:egg"} {...others} />);
}

export default Component;
