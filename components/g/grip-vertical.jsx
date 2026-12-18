import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wfoukbczl.css';
import '../../css/k/kji2bhbmy.css';
import '../../css/o/o-7p30b-y.css';
import '../../css/p/p50s8abhy.css';
import '../../css/r/rqnq57ujo.css';
import '../../css/z/zls5ribcn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="wfoukbczl"/><circle class="kji2bhbmy"/><circle class="o-7p30b-y"/><circle class="p50s8abhy"/><circle class="rqnq57ujo"/><circle class="zls5ribcn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:grip-vertical"} {...others} />);
}

export default Component;
