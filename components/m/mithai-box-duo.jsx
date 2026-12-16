import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y1795bu2b.css';
import '../../css/h/hi-oiwbfz.css';
import '../../css/v/v2r53mphb.css';
import '../../css/s/smdzorb1z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y1795bu2b"/><path class="hi-oiwbfz"/><path class="v2r53mphb wm-a"/><path class="smdzorb1z wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mithai-box-duo"} {...others} />);
}

export default Component;
