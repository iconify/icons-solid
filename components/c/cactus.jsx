import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/z76l7yb_l.css';
import '../../css/k/kcqtyqbbh.css';
import '../../css/u/usnwbcn3o.css';
import '../../css/b/b3j-x1fys.css';
import '../../css/n/nkg1eyb7t.css';
import '../../css/v/v5cxxrbib.css';
import '../../css/j/j87r6ibcg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="z76l7yb_l"/><path class="kcqtyqbbh"/><path class="usnwbcn3o wm-shine"/><path class="b3j-x1fys wm-k"/><path class="nkg1eyb7t wm-a"/><path class="v5cxxrbib"/><path class="j87r6ibcg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cactus"} {...others} />);
}

export default Component;
