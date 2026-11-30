import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vb821ub0y.css';
import '../../css/q/qe79639pd.css';
import '../../css/y/ylkyniyuu.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="vb821ub0y"/><path transform="translate(-.664 -.664)scale(1.083)" class="qe79639pd"/><path transform="translate(-.664 -.664)scale(1.083)" class="ylkyniyuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:hospital"} {...others} />);
}

export default Component;
