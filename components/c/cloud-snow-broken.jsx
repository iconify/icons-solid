import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vskx5p9vx.css';
import '../../css/m/mfd8_ejtm.css';
import '../../css/h/hr5199fca.css';
import '../../css/q/qw7hfibha.css';
import '../../css/u/uvl4sbc-a.css';
import '../../css/b/bj6_m_bzl.css';
import '../../css/w/wjpk3wbrg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vskx5p9vx"/><path class="mfd8_ejtm"/><path class="hr5199fca"/><path class="qw7hfibha"/><path class="uvl4sbc-a"/><path class="bj6_m_bzl"/><path class="wjpk3wbrg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-snow-broken"} {...others} />);
}

export default Component;
