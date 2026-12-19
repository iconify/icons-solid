import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj1nrtnyi.css';
import '../../css/q/q6pb-z32j.css';
import '../../css/x/xva1i2bwr.css';
import '../../css/c/cnuovxbxi.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fj1nrtnyi"/><path class="q6pb-z32j"/><path class="xva1i2bwr"/><path class="cnuovxbxi"/><path class="nlfqqub6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-check-broken"} {...others} />);
}

export default Component;
