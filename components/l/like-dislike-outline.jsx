import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bobuljpvt.css';
import '../../css/k/k8iu5repv.css';
import '../../css/t/t-v1z2bsk.css';
import '../../css/e/e944hvj3p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bobuljpvt"/><path class="k8iu5repv"/><path class="t-v1z2bsk"/><path class="e944hvj3p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-dislike-outline"} {...others} />);
}

export default Component;
