import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r9o9_6bhh.css';
import '../../css/d/didmv4rqr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r9o9_6bhh"/><path class="didmv4rqr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:camera-duo-stroke"} {...others} />);
}

export default Component;
