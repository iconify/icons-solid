import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/h2skaibbr.css';
import '../../css/k/kag7sob_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="h2skaibbr"/><path class="kag7sob_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:discover"} {...others} />);
}

export default Component;
