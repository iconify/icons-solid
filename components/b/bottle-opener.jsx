import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sizf0-fdn.css';
import '../../css/u/ucg1btbtq.css';
import '../../css/g/gbru2cc8v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sizf0-fdn"/><path class="ucg1btbtq"/><circle class="gbru2cc8v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bottle-opener"} {...others} />);
}

export default Component;
