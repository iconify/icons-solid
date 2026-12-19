import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/ppj7az8ko.css';
import '../../css/n/nzt2s-bnq.css';
import '../../css/x/xccpu9bus.css';
import '../../css/s/s10_f2bqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ppj7az8ko"/><path class="nzt2s-bnq"/><path class="xccpu9bus"/><path class="s10_f2bqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trade-bulk"} {...others} />);
}

export default Component;
