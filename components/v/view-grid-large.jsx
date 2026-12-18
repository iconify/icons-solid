import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_dm_gbvt.css';
import '../../css/q/qqsvnebuz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="u_dm_gbvt"/><rect class="qqsvnebuz"/><line x1="3.5" x2="8" y1="19.5" y2="19.5"/><line x1="14.25" x2="18.75" y1="19.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:view-grid-large"} {...others} />);
}

export default Component;
