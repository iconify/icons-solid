import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xovif2bvx.css';
import '../../css/q/qsm99m3_b.css';
import '../../css/w/wyd55j84g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xovif2bvx"/><path class="qsm99m3_b"/><path class="wyd55j84g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rotate-left-outline"} {...others} />);
}

export default Component;
