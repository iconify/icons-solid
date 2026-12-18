import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/udhof-71g.css';
import '../../css/a/as1r6pv2f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="udhof-71g"/><path class="as1r6pv2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ticket-sale"} {...others} />);
}

export default Component;
