import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaqm0ub5a.css';
import '../../css/b/b58isb55w.css';
import '../../css/n/nj9g-accq.css';
import '../../css/o/ot8yzyb7e.css';
import '../../css/x/xh5uggbtn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oaqm0ub5a"/><path class="b58isb55w"/><path class="nj9g-accq"/><path class="ot8yzyb7e"/><path class="xh5uggbtn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-audio-duotone"} {...others} />);
}

export default Component;
