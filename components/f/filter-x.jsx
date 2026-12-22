import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tlml-zb4o.css';
import '../../css/t/t4iqx8sll.css';
import '../../css/u/u39enucqi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="tlml-zb4o"/><path class="t4iqx8sll"/><path class="u39enucqi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:filter-x"} {...others} />);
}

export default Component;
