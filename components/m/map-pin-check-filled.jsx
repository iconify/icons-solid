import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tdp9qybnq.css';
import '../../css/e/e48vk-gnp.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/h/h-z8tqb8d.css';
import '../../css/i/i_o-jpbsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tdp9qybnq"/><path class="e48vk-gnp"/><path class="g-kmxqb-l"/><path class="h-z8tqb8d"/><path class="i_o-jpbsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pin-check-filled"} {...others} />);
}

export default Component;
