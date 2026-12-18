import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/r/r25qnrv4g.css';
import '../../css/b/b6a9lkbef.css';
import '../../css/u/ul567-bbp.css';
import '../../css/p/p2w_pwb2n.css';
import '../../css/n/nhp8_1zyx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="r25qnrv4g"/><path class="b6a9lkbef"/><path class="ul567-bbp"/><path class="p2w_pwb2n"/><path class="nhp8_1zyx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:browser"} {...others} />);
}

export default Component;
