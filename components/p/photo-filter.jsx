import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q3iyseb4z.css';
import '../../css/q/q4j34qtyt.css';
import '../../css/l/lrvazm3gp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="q3iyseb4z"/><circle class="q4j34qtyt"/><circle class="lrvazm3gp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:photo-filter"} {...others} />);
}

export default Component;
