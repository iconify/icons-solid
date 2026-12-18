import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/koqor8_sy.css';
import '../../css/s/so0cngbvg.css';
import '../../css/f/fleqv2p5v.css';
import '../../css/b/bj4xiebjz.css';
import '../../css/w/wvrrfbcki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="koqor8_sy"/><rect class="so0cngbvg"/><path class="fleqv2p5v"/><circle class="bj4xiebjz"/><circle class="wvrrfbcki"/><line x1="10.25" x2="13.75" y1="13.5" y2="13.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:car-front"} {...others} />);
}

export default Component;
