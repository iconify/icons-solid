import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h1p4bpbqm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="18.88" x2="13.5" y1="2.92" y2="12.23"/><path class="h1p4bpbqm"/><line x1="12.25" x2="10.63" y1="14.4" y2="17.21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mop"} {...others} />);
}

export default Component;
