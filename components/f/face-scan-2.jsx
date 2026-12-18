import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kgb8_fb2j.css';
import '../../css/s/svq1fbj8x.css';
import '../../css/h/hb-fe_b9b.css';
import '../../css/f/f40q3rdhn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="kgb8_fb2j"/><path class="svq1fbj8x"/><path class="hb-fe_b9b"/><path class="f40q3rdhn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:face-scan-2"} {...others} />);
}

export default Component;
