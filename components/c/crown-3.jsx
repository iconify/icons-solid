import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/c70m1-2ny.css';
import '../../css/p/p5n0-zbub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="c70m1-2ny"/><path class="p5n0-zbub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:crown-3"} {...others} />);
}

export default Component;
