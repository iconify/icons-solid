import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xia2dxbwa.css';
import '../../css/u/ur5z7tctv.css';
import '../../css/e/eisa2cb9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xia2dxbwa"/><path class="ur5z7tctv"/><path class="eisa2cb9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:plane-takeoff-filled"} {...others} />);
}

export default Component;
