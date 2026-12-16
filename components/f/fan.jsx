import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/hjxkswb2o.css';
import '../../css/x/x24hwfu4o.css';
import '../../css/w/wbcx76b0z.css';
import '../../css/c/c1pauh5-b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="hjxkswb2o wm-shadow"/><path class="wm-shadow x24hwfu4o"/><path class="wbcx76b0z"/><path class="c1pauh5-b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:fan"} {...others} />);
}

export default Component;
