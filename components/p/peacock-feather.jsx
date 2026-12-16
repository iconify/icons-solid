import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wi3vfmbif.css';
import '../../css/q/qo6brabbm.css';
import '../../css/t/tua2jd27c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wi3vfmbif"/><circle class="qo6brabbm wm-a"/><circle class="tua2jd27c wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:peacock-feather"} {...others} />);
}

export default Component;
