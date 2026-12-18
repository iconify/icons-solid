import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/leud520lu.css';
import '../../css/k/kx3o2ybll.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="leud520lu"/><path class="kx3o2ybll"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:google-duo-stroke"} {...others} />);
}

export default Component;
