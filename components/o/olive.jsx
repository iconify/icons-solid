import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/no005mbng.css';
import '../../css/i/ipad7w7cn.css';
import '../../css/f/fodolabwq.css';
import '../../css/d/ds2fgwbpc.css';
import '../../css/x/xes1cybzc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="no005mbng"/><circle class="ipad7w7cn"/><circle class="fodolabwq"/><path class="ds2fgwbpc"/><circle class="xes1cybzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:olive"} {...others} />);
}

export default Component;
