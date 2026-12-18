import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pt2gaqluq.css';
import '../../css/t/tlog03boq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="pt2gaqluq"/><path class="tlog03boq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:leaf"} {...others} />);
}

export default Component;
