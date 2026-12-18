import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vja9vkbgu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vja9vkbgu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:thumb-reaction-dislike"} {...others} />);
}

export default Component;
