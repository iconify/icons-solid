import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xvy6rjb2u.css';
import '../../css/w/wr2qd-bdq.css';
import '../../css/b/baac82yxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xvy6rjb2u"/><path class="wr2qd-bdq"/><path class="baac82yxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pc-case"} {...others} />);
}

export default Component;
