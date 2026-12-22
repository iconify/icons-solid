import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/giuykuf0v.css';
import '../../css/j/jee5rodqv.css';
import '../../css/y/y0-od-yav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="giuykuf0v"/><path class="jee5rodqv"/><path class="y0-od-yav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-down"} {...others} />);
}

export default Component;
