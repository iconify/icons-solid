import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/s3du37bal.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/v/vx984ygoq.css';
import '../../css/n/n2d84wbej.css';
import '../../css/y/y_j_rzbxk.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGn6CGBbIH" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="s3du37bal"/></mask></defs><g mask="url(#SVGn6CGBbIH)"><path class="h9qe0ib-l"/></g><g mask="url(#SVGn6CGBbIH)"><path class="vx984ygoq"/></g><g mask="url(#SVGn6CGBbIH)"><path class="n2d84wbej"/></g><path class="y_j_rzbxk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:clock-check"} {...others} />);
}

export default Component;
