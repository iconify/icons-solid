import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x1xfko8kv.css';
import '../../css/n/ngb1ugrdl.css';
import '../../css/c/co4nlbwcq.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="x1xfko8kv"/><rect class="ngb1ugrdl"/><rect class="co4nlbwcq"/><path class="hgmq58j-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:view-grid-check"} {...others} />);
}

export default Component;
