import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ob-o250px.css';
import '../../css/n/nnhguibts.css';
import '../../css/x/xdw7d_njq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ob-o250px"/><path class="nnhguibts"/><path class="xdw7d_njq"/><line x1="5" x2="19" y1="8.5" y2="8.5"/><line x1="9.75" x2="14.25" y1="13.5" y2="13.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-print"} {...others} />);
}

export default Component;
