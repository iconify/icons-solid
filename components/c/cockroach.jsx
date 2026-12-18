import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pgivucb3h.css';
import '../../css/w/w62xxrb6j.css';
import '../../css/r/r23w5abfp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pgivucb3h"/><circle class="w62xxrb6j"/><path class="r23w5abfp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cockroach"} {...others} />);
}

export default Component;
