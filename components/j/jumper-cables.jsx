import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rp61ajb3r.css';
import '../../css/h/he-x1khnu.css';
import '../../css/p/p5zpfywxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rp61ajb3r"/><rect class="he-x1khnu"/><path class="p5zpfywxa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:jumper-cables"} {...others} />);
}

export default Component;
