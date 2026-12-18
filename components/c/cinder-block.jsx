import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1d--4b7f.css';
import '../../css/h/hqc2j4bqb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k1d--4b7f"/><path class="hqc2j4bqb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cinder-block"} {...others} />);
}

export default Component;
