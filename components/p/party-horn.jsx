import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/llwl5tqcb.css';
import '../../css/c/cfxc03b5v.css';
import '../../css/r/ro97d7btz.css';
import '../../css/l/l5ajex2ph.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="llwl5tqcb"/><circle class="cfxc03b5v"/><circle class="ro97d7btz"/><circle class="l5ajex2ph"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:party-horn"} {...others} />);
}

export default Component;
