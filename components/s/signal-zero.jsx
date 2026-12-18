import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xzomy732b.css';
import '../../css/b/b-hr6-bdb.css';
import '../../css/e/ezmljdbjh.css';
import '../../css/r/rqme_ksyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xzomy732b"/><path class="b-hr6-bdb"/><path class="ezmljdbjh"/><path class="rqme_ksyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:signal-zero"} {...others} />);
}

export default Component;
