import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mbuf-9hri.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mbuf-9hri"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-align-vert-bc"} {...others} />);
}

export default Component;
