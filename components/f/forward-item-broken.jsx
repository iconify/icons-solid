import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kl6yonbzk.css';
import '../../css/g/gp_6r3pkm.css';
import '../../css/z/zp-qg9bpj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kl6yonbzk"/><path class="gp_6r3pkm"/><path class="zp-qg9bpj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-item-broken"} {...others} />);
}

export default Component;
