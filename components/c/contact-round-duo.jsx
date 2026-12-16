import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xwv7yviny.css';
import '../../css/h/hbl7pjx8z.css';
import '../../css/m/mbcrzs1oh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xwv7yviny"/><path class="hbl7pjx8z wm-a"/><path class="mbcrzs1oh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:contact-round-duo"} {...others} />);
}

export default Component;
