import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qwbqbhfpo.css';
import '../../css/w/wga0aktzd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qwbqbhfpo"/><path class="wga0aktzd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:video-call-duo-solid"} {...others} />);
}

export default Component;
