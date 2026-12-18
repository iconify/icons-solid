import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/x9b2kst1l.css';
import '../../css/g/gc7ztfb4d.css';
import '../../css/c/cz6-l_bvt.css';
import '../../css/s/s4wt68nsf.css';
import '../../css/u/u257y5bvo.css';
import '../../css/m/mpgupdb4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="x9b2kst1l"/><path class="gc7ztfb4d"/><path class="cz6-l_bvt"/><path class="s4wt68nsf"/><path class="u257y5bvo"/><path class="mpgupdb4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list"} {...others} />);
}

export default Component;
