import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/avwtce_mq.css';
import '../../css/s/s_dqcfbkq.css';
import '../../css/f/f8gy95puc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="avwtce_mq"/><path class="s_dqcfbkq"/><path class="f8gy95puc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-cloud-bulk"} {...others} />);
}

export default Component;
