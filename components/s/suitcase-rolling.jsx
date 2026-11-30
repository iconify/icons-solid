import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jvy2rwbfh.css';
import '../../css/s/s7gdycc8o.css';
import '../../css/m/mdkhxrujn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jvy2rwbfh"/><path class="s7gdycc8o"/><path class="mdkhxrujn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:suitcase-rolling"} {...others} />);
}

export default Component;
