import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q-29elbhe.css';
import '../../css/z/zuk9fr36c.css';
import '../../css/e/eer90nb-s.css';
import '../../css/f/fufcgfblt.css';
import '../../css/f/fq76m7epm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="q-29elbhe wm-shadow"/><path class="wm-shadow zuk9fr36c"/><path class="eer90nb-s"/><path class="fufcgfblt"/><path class="fq76m7epm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:chart-donut"} {...others} />);
}

export default Component;
