import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pwqvn6b1i.css';
import '../../css/x/xhqnm1bvk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pwqvn6b1i"/><path class="xhqnm1bvk"/><line x1="18" x2="20.5" y1="10.5" y2="10.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:snorkel"} {...others} />);
}

export default Component;
