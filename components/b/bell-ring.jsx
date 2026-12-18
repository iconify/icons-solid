import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/l/lzstw_b-r.css';
import '../../css/n/n9__pbcit.css';
import '../../css/s/setwvywth.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="lzstw_b-r"/><path class="n9__pbcit"/><path class="setwvywth"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bell-ring"} {...others} />);
}

export default Component;
