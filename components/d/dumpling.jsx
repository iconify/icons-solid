import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/po9z33o-b.css';
import '../../css/t/t_8lribsr.css';
import '../../css/e/e669g-bqb.css';
import '../../css/x/x8_uhey5y.css';
import '../../css/w/w1_fbcb0c.css';
import '../../css/v/v7p1cxbqy.css';
import '../../css/c/ckybeuu3a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="po9z33o-b wm-shadow"/><path class="t_8lribsr wm-k"/><path class="e669g-bqb wm-k"/><path class="wm-k x8_uhey5y"/><path class="w1_fbcb0c wm-shine"/><path class="v7p1cxbqy wm-k"/><path class="ckybeuu3a wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:dumpling"} {...others} />);
}

export default Component;
