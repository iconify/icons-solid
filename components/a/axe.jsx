import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pzg2v7bit.css';
import '../../css/k/kcz7hmbuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pzg2v7bit"/><path class="kcz7hmbuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:axe"} {...others} />);
}

export default Component;
