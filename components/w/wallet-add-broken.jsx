import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj1nrtnyi.css';
import '../../css/c/cnuovxbxi.css';
import '../../css/q/q6pb-z32j.css';
import '../../css/t/t330cabtp.css';
import '../../css/y/yqh890bbn.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fj1nrtnyi"/><path class="cnuovxbxi"/><path class="q6pb-z32j"/><path class="t330cabtp"/><path class="yqh890bbn"/><path class="nlfqqub6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-add-broken"} {...others} />);
}

export default Component;
