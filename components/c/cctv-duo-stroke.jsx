import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yv7q5n-vq.css';
import '../../css/z/zaapd9bsj.css';
import '../../css/u/utph9bc6y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yv7q5n-vq"/><path class="zaapd9bsj"/><path class="utph9bc6y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:cctv-duo-stroke"} {...others} />);
}

export default Component;
