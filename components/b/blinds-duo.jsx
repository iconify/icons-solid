import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/snfqdnbfu.css';
import '../../css/e/eev2wypdx.css';
import '../../css/n/n3c7gubll.css';
import '../../css/l/l72ohcbsb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="snfqdnbfu wm-a"/><path class="eev2wypdx"/><path class="n3c7gubll wm-a"/><path class="l72ohcbsb wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:blinds-duo"} {...others} />);
}

export default Component;
