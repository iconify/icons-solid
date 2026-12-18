import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uxdq_0bft.css';
import '../../css/k/kpvjm24jz.css';
import '../../css/z/ziv5gkuqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="uxdq_0bft"/><path class="kpvjm24jz"/><path class="ziv5gkuqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:person-waving"} {...others} />);
}

export default Component;
