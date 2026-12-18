import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqpszjnlt.css';
import '../../css/n/nn2mznbaj.css';
import '../../css/w/w8yfmnq3e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tqpszjnlt"/><rect class="nn2mznbaj"/><path class="w8yfmnq3e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:clipboard-check"} {...others} />);
}

export default Component;
