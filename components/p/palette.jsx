import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxw05tkfz.css';
import '../../css/f/fpe56tbzt.css';
import '../../css/n/nids_jbiz.css';
import '../../css/z/zlvyok8-a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fxw05tkfz"/><path class="fpe56tbzt"/><path class="nids_jbiz"/><path class="zlvyok8-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:palette"} {...others} />);
}

export default Component;
