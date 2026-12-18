import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rtp44lbwt.css';
import '../../css/m/mkct7xb0j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rtp44lbwt"/><path class="mkct7xb0j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:rocket-ship-duo-stroke"} {...others} />);
}

export default Component;
