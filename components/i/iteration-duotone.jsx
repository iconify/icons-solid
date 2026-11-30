import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k-rxz29-m.css';
import '../../css/u/ujkojwbyb.css';
import '../../css/a/azdvjnnhi.css';
import '../../css/n/niye83xof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k-rxz29-m"/><path class="ujkojwbyb"/><path class="azdvjnnhi"/><path class="niye83xof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:iteration-duotone"} {...others} />);
}

export default Component;
