import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/loq_zpb4n.css';
import '../../css/n/n4kvwgnll.css';
import '../../css/k/kh6tu1bzl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="loq_zpb4n"/><path class="n4kvwgnll"/><path class="kh6tu1bzl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-5-bulk"} {...others} />);
}

export default Component;
