import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hn8eh6beh.css';
import '../../css/v/vk37neypm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hn8eh6beh"/><path class="vk37neypm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pencil-edit-duo-solid"} {...others} />);
}

export default Component;
