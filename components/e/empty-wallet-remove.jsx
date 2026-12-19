import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s4hq-9b0c.css';
import '../../css/y/yx-xidzaz.css';
import '../../css/m/m6ci-bbii.css';
import '../../css/v/vg9otabsr.css';
import '../../css/e/eu5ux_b6h.css';
import '../../css/u/u64n7bgkb.css';
import '../../css/l/lzippfbjf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s4hq-9b0c"/><path class="yx-xidzaz"/><path class="m6ci-bbii"/><path class="vg9otabsr"/><path class="eu5ux_b6h"/><path class="u64n7bgkb"/><path class="lzippfbjf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:empty-wallet-remove"} {...others} />);
}

export default Component;
