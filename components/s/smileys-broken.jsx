import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ihr2odspx.css';
import '../../css/f/fxj4t2bkg.css';
import '../../css/f/fc69hh77a.css';
import '../../css/p/pulgoyorw.css';
import '../../css/u/ulbw-9jym.css';
import '../../css/h/hkdj-_bfs.css';
import '../../css/m/ms2tk-bwm.css';
import '../../css/z/z7h6c9b0a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ihr2odspx"/><path class="fxj4t2bkg"/><path class="fc69hh77a"/><path class="pulgoyorw"/><path class="ulbw-9jym"/><path class="hkdj-_bfs"/><path class="ms2tk-bwm"/><path class="z7h6c9b0a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smileys-broken"} {...others} />);
}

export default Component;
