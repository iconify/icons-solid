import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/h/h7o2d5h7l.css';
import '../../css/o/o2fmq3-ao.css';
import '../../css/x/xruan_b7w.css';
import '../../css/h/h_yp96b9h.css';
import '../../css/m/my9v_2bjn.css';
import '../../css/f/fi8amb8qw.css';
import '../../css/a/aapx8jbps.css';
import '../../css/j/j5tjbj7qv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG5X7N0kif" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="h7o2d5h7l"/><path class="o2fmq3-ao"/></mask><mask id="SVGNpD6cblW" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="o2fmq3-ao"/></mask></defs><g mask="url(#SVG5X7N0kif)"><path class="xruan_b7w"/></g><g mask="url(#SVG5X7N0kif)"><path class="h_yp96b9h"/></g><g mask="url(#SVG5X7N0kif)"><path class="my9v_2bjn"/></g><g mask="url(#SVG5X7N0kif)"><path class="fi8amb8qw"/></g><g mask="url(#SVGNpD6cblW)"><path class="aapx8jbps"/></g><path class="j5tjbj7qv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flask-off"} {...others} />);
}

export default Component;
