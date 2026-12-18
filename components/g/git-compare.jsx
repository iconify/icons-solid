import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bl35w1bdu.css';
import '../../css/f/fi0hyab1o.css';
import '../../css/q/q24lysxcm.css';
import '../../css/b/bx8pm4bbn.css';
import '../../css/u/u7r30-beb.css';
import '../../css/e/ecigmhdhs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bl35w1bdu"/><path class="fi0hyab1o"/><path class="q24lysxcm"/><path class="bx8pm4bbn"/><path class="u7r30-beb"/><path class="ecigmhdhs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:git-compare"} {...others} />);
}

export default Component;
