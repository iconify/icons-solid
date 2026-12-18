import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vfrly0r6j.css';
import '../../css/q/qz37xcc-j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vfrly0r6j"/><path clip-rule="evenodd" class="qz37xcc-j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:lightning-thunder-electric-on-duo-solid"} {...others} />);
}

export default Component;
