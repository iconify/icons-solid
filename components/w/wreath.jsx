import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/ql0kinolc.css';
import '../../css/z/zy9tid_7b.css';
import '../../css/w/wjd8doaam.css';
import '../../css/w/wcac9-gwa.css';
import '../../css/h/h2qf0dzdz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="ql0kinolc wm-shadow"/><path class="wm-shadow zy9tid_7b"/><path class="wjd8doaam"/><path class="wcac9-gwa"/><path class="h2qf0dzdz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:wreath"} {...others} />);
}

export default Component;
