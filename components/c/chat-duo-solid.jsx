import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hngrg1boy.css';
import '../../css/y/yqd4hlbbh.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="hngrg1boy"/><path class="yqd4hlbbh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chat-duo-solid"} {...others} />);
}

export default Component;
