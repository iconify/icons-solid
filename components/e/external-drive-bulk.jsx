import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l8ll51b5k.css';
import '../../css/b/bbf8ms-qe.css';
import '../../css/a/aepav8bqq.css';
import '../../css/m/muonkr_om.css';
import '../../css/b/b-naigbfh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="l8ll51b5k"/><path class="bbf8ms-qe"/><path class="aepav8bqq"/><path class="muonkr_om"/><path class="b-naigbfh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:external-drive-bulk"} {...others} />);
}

export default Component;
