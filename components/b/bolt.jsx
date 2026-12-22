import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x9oox8bbb.css';
import '../../css/x/x997rbc4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="x9oox8bbb"/><path class="x997rbc4h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:bolt"} {...others} />);
}

export default Component;
