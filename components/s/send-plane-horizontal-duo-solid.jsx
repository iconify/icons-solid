import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n6j10ty6m.css';
import '../../css/s/sqh2ljbau.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n6j10ty6m"/><path class="sqh2ljbau"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:send-plane-horizontal-duo-solid"} {...others} />);
}

export default Component;
