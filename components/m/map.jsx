import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/x582_z7vu.css';
import '../../css/a/a52_jcbbd.css';
import '../../css/k/kl5reubcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="x582_z7vu"/><path class="a52_jcbbd"/><path class="kl5reubcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:map"} {...others} />);
}

export default Component;
