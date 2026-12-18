import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rpkm-rtxd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="14.5" x2="14.5" y1="10" y2="3"/><path class="rpkm-rtxd"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:upload-off"} {...others} />);
}

export default Component;
