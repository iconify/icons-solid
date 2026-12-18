import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/b/btoatzvfu.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/m/ms_kdqsdw.css';
import '../../css/a/as_tksbmq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGetV5AeMt" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="btoatzvfu"/></mask></defs><g mask="url(#SVGetV5AeMt)"><path class="e6bi-eb6z"/></g><path class="ms_kdqsdw"/><path class="as_tksbmq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:square-pen"} {...others} />);
}

export default Component;
