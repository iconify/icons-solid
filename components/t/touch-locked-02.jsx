import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/c_fv5d2kk.css';
import '../../css/p/pg1i_usvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="c_fv5d2kk"/><path class="pg1i_usvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:touch-locked-02"} {...others} />);
}

export default Component;
