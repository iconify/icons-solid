import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g3fw41zos.css';
import '../../css/p/p1cuxvbvu.css';
import '../../css/l/lzsez1bvp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g3fw41zos"/><path class="p1cuxvbvu"/><path class="lzsez1bvp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wing-wing-outline"} {...others} />);
}

export default Component;
