import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zmbpf0bgs.css';
import '../../css/z/z3w-7o2kp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zmbpf0bgs"/><path class="z3w-7o2kp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:clipboard-check-contrast"} {...others} />);
}

export default Component;
