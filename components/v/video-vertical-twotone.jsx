import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/otjviqpex.css';
import '../../css/s/sxh9brdwd.css';
import '../../css/c/c9is6gbwr.css';
import '../../css/h/hscs72bop.css';
import '../../css/c/cyx1767na.css';
import '../../css/f/f0_hq-60q.css';
import '../../css/e/eiq0h4ttt.css';
import '../../css/m/mgxy1qbws.css';
import '../../css/a/a-tibibdv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="otjviqpex"/><path class="sxh9brdwd"/><path class="c9is6gbwr"/><path class="hscs72bop"/><path class="cyx1767na"/><path class="f0_hq-60q"/><path class="eiq0h4ttt"/><path class="mgxy1qbws"/><path class="a-tibibdv"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-vertical-twotone"} {...others} />);
}

export default Component;
