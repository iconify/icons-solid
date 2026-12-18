import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mgeg2jbbg.css';
import '../../css/s/s-k_dnbnz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mgeg2jbbg"/><path class="s-k_dnbnz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:volume-two-duo-stroke"} {...others} />);
}

export default Component;
