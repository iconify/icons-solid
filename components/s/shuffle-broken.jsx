import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jl95ddc-s.css';
import '../../css/w/wgx5x63db.css';
import '../../css/b/bo8yq1pne.css';
import '../../css/y/yu88d-klb.css';
import '../../css/f/fm1k_ubpf.css';
import '../../css/f/fpradxb4i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jl95ddc-s"/><path class="wgx5x63db"/><path class="bo8yq1pne"/><path class="yu88d-klb"/><path class="fm1k_ubpf"/><path class="fpradxb4i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shuffle-broken"} {...others} />);
}

export default Component;
