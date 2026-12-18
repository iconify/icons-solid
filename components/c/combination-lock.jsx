import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d3t4id-8c.css';
import '../../css/y/yw9o8msxl.css';
import '../../css/y/yrd4gkbba.css';
import '../../css/g/gz2plxlbc.css';
import '../../css/i/i_5fg6rrd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="d3t4id-8c"/><path class="yw9o8msxl"/><path class="yrd4gkbba"/><path class="gz2plxlbc"/><path class="i_5fg6rrd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:combination-lock"} {...others} />);
}

export default Component;
