import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/ghn_kwwcv.css';
import '../../css/s/s__mjhbco.css';
import '../../css/j/j9mlgbcgc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ghn_kwwcv"/><path class="s__mjhbco"/><path class="j9mlgbcgc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-2-bulk"} {...others} />);
}

export default Component;
