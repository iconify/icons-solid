import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j_tgoebqi.css';
import '../../css/b/bwbct1r9b.css';
import '../../css/e/e56udwbth.css';
import '../../css/q/qntmovbpi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j_tgoebqi"/><path class="bwbct1r9b"/><path class="e56udwbth"/><path class="qntmovbpi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cast"} {...others} />);
}

export default Component;
