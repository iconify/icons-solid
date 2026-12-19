import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e7ecfrbay.css';
import '../../css/u/u-omk4b_j.css';
import '../../css/j/j2enrk-og.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e7ecfrbay"/><path class="u-omk4b_j"/><path class="j2enrk-og"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:status-bulk"} {...others} />);
}

export default Component;
