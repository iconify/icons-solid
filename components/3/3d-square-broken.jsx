import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/imb1_vbcb.css';
import '../../css/m/mos8oxbot.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/g/g6uf5kb_t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="imb1_vbcb"/><path class="mos8oxbot"/><path class="cqm35ob4n"/><path class="g6uf5kb_t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-square-broken"} {...others} />);
}

export default Component;
