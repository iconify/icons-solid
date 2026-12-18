import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ih9pyvels.css';
import '../../css/l/lc-_ptbtp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ih9pyvels"/><path class="lc-_ptbtp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cron-job"} {...others} />);
}

export default Component;
