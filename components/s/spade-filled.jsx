import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nwu5wjl0a.css';
import '../../css/j/j-lor0z4c.css';
import '../../css/o/oiu-3i4pj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nwu5wjl0a"/><path class="j-lor0z4c"/><path class="oiu-3i4pj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:spade-filled"} {...others} />);
}

export default Component;
