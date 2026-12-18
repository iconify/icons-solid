import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m19fabbcb.css';
import '../../css/o/ox4wre3ls.css';
import '../../css/f/fwwk76q2p.css';
import '../../css/n/nludvcbhn.css';
import '../../css/m/m__m12bpp.css';
import '../../css/w/wn8cdm4gk.css';
import '../../css/b/b9nerx8dh.css';
import '../../css/i/i7b-d69bn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m19fabbcb"/><path class="ox4wre3ls"/><path class="fwwk76q2p"/><path class="nludvcbhn"/><path class="m__m12bpp"/><path class="wn8cdm4gk"/><path class="b9nerx8dh"/><path class="i7b-d69bn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:table-columns-split"} {...others} />);
}

export default Component;
