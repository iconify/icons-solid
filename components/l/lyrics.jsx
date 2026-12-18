import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vlq2e72ak.css';
import '../../css/s/su3ccvbfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="13.5" y1="5" y2="5"/><line x1="3.5" x2="13.5" y1="10.5" y2="10.5"/><line x1="3.5" x2="9" y1="16" y2="16"/><circle class="vlq2e72ak"/><path class="su3ccvbfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lyrics"} {...others} />);
}

export default Component;
