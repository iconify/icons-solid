import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a41jhdbdk.css';
import '../../css/o/onv1dk3vk.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="a41jhdbdk"/><path class="onv1dk3vk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medicine-pill-capsule-solid"} {...others} />);
}

export default Component;
