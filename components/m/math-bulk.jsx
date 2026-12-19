import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/l/ley25sb_s.css';
import '../../css/n/nxhxowbuq.css';
import '../../css/t/t6bwnjpbq.css';
import '../../css/d/dm_fedcki.css';
import '../../css/n/ngknj1sqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="ley25sb_s"/><path class="nxhxowbuq"/><path class="t6bwnjpbq"/><path class="dm_fedcki"/><path class="ngknj1sqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:math-bulk"} {...others} />);
}

export default Component;
