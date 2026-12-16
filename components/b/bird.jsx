import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wj1mul2ge.css';
import '../../css/e/eoch7bbbp.css';
import '../../css/s/sup-cen7f.css';
import '../../css/x/xbhpxzqze.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wj1mul2ge wm-shadow"/><path class="eoch7bbbp wm-shadow"/><path class="sup-cen7f"/><path class="xbhpxzqze"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:bird"} {...others} />);
}

export default Component;
