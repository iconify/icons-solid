import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/c/clbnbsbyb.css';
import '../../css/a/ay52vt3et.css';
import '../../css/q/qtghj-5nn.css';
import '../../css/y/ye67drb7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="clbnbsbyb"/><path class="ay52vt3et"/><path class="qtghj-5nn"/><path class="ye67drb7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:flag"} {...others} />);
}

export default Component;
