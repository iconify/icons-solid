import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/yvvjueilh.css';
import '../../css/o/obqaajbai.css';
import '../../css/w/wjwcjzb_s.css';
import '../../css/y/yc77vrbwf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow yvvjueilh"/><path class="obqaajbai wm-shadow"/><path class="wjwcjzb_s"/><path class="yc77vrbwf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-bunny"} {...others} />);
}

export default Component;
