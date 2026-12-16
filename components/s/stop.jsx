import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/ww9i_wb5h.css';
import '../../css/f/fn5e1w23p.css';
import '../../css/f/ftwdohb0d.css';
import '../../css/h/hybleky8i.css';
import '../../css/r/rugfzp-ln.css';
import '../../css/u/u0kjewsxp.css';
import '../../css/h/h4g9-ktyz.css';
import '../../css/p/pq2kt05mh.css';
import '../../css/c/cz2y0ny9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-shadow ww9i_wb5h"/><path class="fn5e1w23p wm-shadow"/><path class="ftwdohb0d"/><path class="hybleky8i"/><path class="rugfzp-ln"/><path class="u0kjewsxp"/><path class="h4g9-ktyz wm-shine"/><path class="pq2kt05mh wm-shine"/><path class="cz2y0ny9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:stop"} {...others} />);
}

export default Component;
