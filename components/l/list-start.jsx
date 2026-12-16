import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vj-7lcbqf.css';
import '../../css/b/buuliwbmt.css';
import '../../css/p/pflzjj0hj.css';
import '../../css/o/okgf-sbcd.css';
import '../../css/m/m9av5nbxa.css';
import '../../css/r/rox-7s7ej.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vj-7lcbqf wm-k"/><path class="buuliwbmt wm-k"/><path class="pflzjj0hj wm-k"/><path class="okgf-sbcd wm-a"/><path class="m9av5nbxa wm-a"/><path class="rox-7s7ej wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:list-start"} {...others} />);
}

export default Component;
