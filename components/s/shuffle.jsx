import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/f/fqdpt-p6y.css';
import '../../css/s/sscalxbjt.css';
import '../../css/t/t7wol94yx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG9kNkA2hK" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="fqdpt-p6y"/></mask></defs><g mask="url(#SVG9kNkA2hK)"><path class="sscalxbjt"/></g><path class="t7wol94yx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shuffle"} {...others} />);
}

export default Component;
