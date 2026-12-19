import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ov8ft_b9o.css';
import '../../css/e/eanq_7dvb.css';
import '../../css/o/o5y31wb6p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ov8ft_b9o"/><path class="eanq_7dvb"/><path class="o5y31wb6p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:creative-commons-bulk"} {...others} />);
}

export default Component;
