import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/czzqcub0g.css';
import '../../css/u/u9tfhubgp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="czzqcub0g"/><path class="u9tfhubgp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pomegranate"} {...others} />);
}

export default Component;
