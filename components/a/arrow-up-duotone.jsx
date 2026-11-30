import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n7dno0bmk.css';
import '../../css/l/l-usy9b3i.css';
import '../../css/l/lurjcz9uc.css';
import '../../css/c/ce8hefgru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n7dno0bmk"/><path class="l-usy9b3i"/><path class="lurjcz9uc"/><path class="ce8hefgru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-up-duotone"} {...others} />);
}

export default Component;
