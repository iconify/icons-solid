import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tgkxdp29t.css';
import '../../css/m/mtotobtmq.css';
import '../../css/q/qyp8l-bip.css';
import '../../css/c/c5k3abslx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tgkxdp29t"/><path class="mtotobtmq"/><path class="qyp8l-bip"/><path class="c5k3abslx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-broken"} {...others} />);
}

export default Component;
