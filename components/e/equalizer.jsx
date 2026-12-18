import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdy1q_bjf.css';
import '../../css/p/ptvu1u_4n.css';
import '../../css/e/ecyiiytap.css';
import '../../css/j/j7v8dy70z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="vdy1q_bjf"/><circle class="ptvu1u_4n"/><circle class="ecyiiytap"/><path class="j7v8dy70z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:equalizer"} {...others} />);
}

export default Component;
