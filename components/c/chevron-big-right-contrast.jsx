import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/du8l99e2s.css';
import '../../css/k/ktf1s6csc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="du8l99e2s"/><path class="ktf1s6csc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chevron-big-right-contrast"} {...others} />);
}

export default Component;
