import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f52rwqbnh.css';
import '../../css/o/odblv1a0w.css';
import '../../css/o/o9_k6b4qz.css';
import '../../css/g/gy6robbwa.css';
import '../../css/q/qgwaaqqva.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f52rwqbnh"/><path class="odblv1a0w"/><path class="o9_k6b4qz"/><path class="gy6robbwa"/><path class="qgwaaqqva"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-3-broken"} {...others} />);
}

export default Component;
