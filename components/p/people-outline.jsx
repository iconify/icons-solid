import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/idxrnobaz.css';
import '../../css/x/xd59u2nsf.css';
import '../../css/a/azr1crbxq.css';
import '../../css/y/yod3wcc8u.css';
import '../../css/e/em9ob-c2w.css';
import '../../css/l/lnr0dm35i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="idxrnobaz"/><path class="xd59u2nsf"/><path class="azr1crbxq"/><path class="yod3wcc8u"/><path class="em9ob-c2w"/><path class="lnr0dm35i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:people-outline"} {...others} />);
}

export default Component;
