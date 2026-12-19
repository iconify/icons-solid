import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vht8i_3dq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vht8i_3dq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:3-circles-link"} {...others} />);
}

export default Component;
