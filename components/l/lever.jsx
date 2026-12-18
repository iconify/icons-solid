import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i4jms_bob.css';
import '../../css/c/cq8onxbti.css';
import '../../css/h/hr2_g4bvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3" x2="21" y1="17" y2="11"/><path class="i4jms_bob"/><circle class="cq8onxbti"/><line x1="18.5" x2="18.5" y1="3.5" y2="8.75"/><path class="hr2_g4bvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lever"} {...others} />);
}

export default Component;
