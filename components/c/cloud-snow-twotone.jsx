import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ocao649hy.css';
import '../../css/h/hr5199fca.css';
import '../../css/q/qw7hfibha.css';
import '../../css/w/w1jtzzd9c.css';
import '../../css/n/nf2ilqmsl.css';
import '../../css/s/sfdwz1blg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ocao649hy"/><path class="hr5199fca"/><path class="qw7hfibha"/><path class="w1jtzzd9c"/><path class="nf2ilqmsl"/><path class="sfdwz1blg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-snow-twotone"} {...others} />);
}

export default Component;
