import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uc_wtxmyc.css';
import '../../css/q/qx1wfik7a.css';
import '../../css/p/pl8f25-nx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uc_wtxmyc"/><path class="qx1wfik7a"/><path class="pl8f25-nx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dataset"} {...others} />);
}

export default Component;
