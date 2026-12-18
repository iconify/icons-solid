import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m8_0hlb1y.css';
import '../../css/v/v936ahbgu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m8_0hlb1y"/><path class="v936ahbgu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:keyboard-wireless-duo-solid"} {...others} />);
}

export default Component;
