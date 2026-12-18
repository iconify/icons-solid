import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/drfy9kbbg.css';
import '../../css/r/ry_uy78kc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="drfy9kbbg"/><path class="ry_uy78kc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:send-plane-horizontal-duo-stroke"} {...others} />);
}

export default Component;
