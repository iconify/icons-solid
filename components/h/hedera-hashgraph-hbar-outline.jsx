import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k5p6wwboz.css';
import '../../css/y/yq-6qdbml.css';
import '../../css/s/smei5ppqj.css';
import '../../css/m/me2erhb2z.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k5p6wwboz"/><path class="yq-6qdbml"/><path class="smei5ppqj"/><path class="me2erhb2z"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hedera-hashgraph-hbar-outline"} {...others} />);
}

export default Component;
