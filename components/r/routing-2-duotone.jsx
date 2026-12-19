import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/ki546rbkv.css';
import '../../css/f/f10a6aczz.css';
import '../../css/k/kwtog-bfi.css';
import '../../css/g/gh-ljzbag.css';
import '../../css/z/z3wscybcc.css';
import '../../css/j/jl23rtxdl.css';
import '../../css/y/yuv8vijsk.css';
import '../../css/s/s-pdcpb3u.css';
import '../../css/l/lsc-kls0m.css';
import '../../css/a/ajq5dvb7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ki546rbkv"/><path class="f10a6aczz"/><path class="kwtog-bfi"/><path class="gh-ljzbag"/><path class="z3wscybcc"/></g><path class="jl23rtxdl"/><path class="yuv8vijsk"/><path class="s-pdcpb3u"/><path class="lsc-kls0m"/><path class="ajq5dvb7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:routing-2-duotone"} {...others} />);
}

export default Component;
