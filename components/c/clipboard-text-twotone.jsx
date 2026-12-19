import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wc8iz7bmy.css';
import '../../css/m/m-djy03pf.css';
import '../../css/d/d1-63ob8i.css';
import '../../css/l/l2qpixbiq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="wc8iz7bmy"/><path class="m-djy03pf"/><path class="d1-63ob8i"/><path class="l2qpixbiq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-text-twotone"} {...others} />);
}

export default Component;
