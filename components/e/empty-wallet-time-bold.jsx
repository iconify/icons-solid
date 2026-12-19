import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z81moqbru.css';
import '../../css/q/qp-vj2bnc.css';
import '../../css/e/ehg3g85bn.css';
import '../../css/k/k566qmb4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z81moqbru"/><path class="qp-vj2bnc"/><path class="ehg3g85bn"/><path class="k566qmb4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-time-bold"} {...others} />);
}

export default Component;
