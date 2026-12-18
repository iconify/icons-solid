import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/buk9f0brs.css';
import '../../css/q/q0w-91b-h.css';
import '../../css/h/hntbbqgcc.css';
import '../../css/k/k1622pxzy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="buk9f0brs"/><path class="q0w-91b-h"/><path class="hntbbqgcc"/><path class="k1622pxzy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:users"} {...others} />);
}

export default Component;
