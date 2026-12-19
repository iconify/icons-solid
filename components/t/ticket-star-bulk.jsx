import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/do1b4036x.css';
import '../../css/l/l1e99xvwp.css';
import '../../css/d/dimtsbcis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="do1b4036x"/><path class="l1e99xvwp"/><path class="dimtsbcis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-star-bulk"} {...others} />);
}

export default Component;
