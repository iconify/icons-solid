import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/t/t4-rq8bio.css';
import '../../css/o/o2fmq3-ao.css';
import '../../css/g/g6fj27bfz.css';
import '../../css/t/t4igiib8p.css';
import '../../css/a/aapx8jbps.css';
import '../../css/j/j5tjbj7qv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG78SnqvCX" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="t4-rq8bio"/><path class="o2fmq3-ao"/></mask><mask id="SVGNpD6cblW" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="o2fmq3-ao"/></mask></defs><g mask="url(#SVG78SnqvCX)"><path class="g6fj27bfz"/></g><g mask="url(#SVG78SnqvCX)"><path class="t4igiib8p"/></g><g mask="url(#SVGNpD6cblW)"><path class="aapx8jbps"/></g><path class="j5tjbj7qv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:video-off"} {...others} />);
}

export default Component;
