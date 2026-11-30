import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g3t-uacww.css';
import '../../css/f/fxnzc9b-v.css';
import '../../css/k/kyegy4w7z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g3t-uacww"/><path class="g3t-uacww"/><path class="fxnzc9b-v"/><path class="kyegy4w7z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:alert-duotone"} {...others} />);
}

export default Component;
