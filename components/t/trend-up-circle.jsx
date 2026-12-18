import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kgboqa7fa.css';
import '../../css/c/c1o5c3bnd.css';
import '../../css/x/xilobvjvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="kgboqa7fa"/><path class="c1o5c3bnd"/><path class="xilobvjvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:trend-up-circle"} {...others} />);
}

export default Component;
