import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mfmmdobht.css';
import '../../css/h/hmzag8bwk.css';
import '../../css/o/ok3k4mjef.css';
import '../../css/j/j0zq68b4b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="mfmmdobht"/><path class="hmzag8bwk"/><path class="ok3k4mjef"/><path class="j0zq68b4b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pizza"} {...others} />);
}

export default Component;
