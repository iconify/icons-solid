import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t1_oxbr1k.css';
import '../../css/k/kwqx8ac0d.css';
import '../../css/t/tyoys771l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t1_oxbr1k"/><path class="kwqx8ac0d"/><path class="tyoys771l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:map-2-outline"} {...others} />);
}

export default Component;
