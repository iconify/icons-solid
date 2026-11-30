import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vftmbtb4a.css';
import '../../css/x/xu5ev5e_g.css';
import '../../css/n/nyeqy1xus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vftmbtb4a"/><path class="xu5ev5e_g"/><path class="nyeqy1xus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-shield"} {...others} />);
}

export default Component;
