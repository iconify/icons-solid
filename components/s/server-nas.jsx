import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kohwz9b1x.css';
import '../../css/r/r2iwnhbbr.css';
import '../../css/f/fbw4h6muc.css';
import '../../css/b/b7mq3wj_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="kohwz9b1x"/><path class="r2iwnhbbr"/><path class="fbw4h6muc"/><path class="b7mq3wj_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:server-nas"} {...others} />);
}

export default Component;
