import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zbwfcfi7s.css';
import '../../css/a/auifdtz6f.css';
import '../../css/t/tqt3ijnmo.css';
import '../../css/m/mv96mte6z.css';
import '../../css/z/zt8y0v_3c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zbwfcfi7s"/><path class="auifdtz6f"/><path class="tqt3ijnmo"/><path class="mv96mte6z"/><path class="zt8y0v_3c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:drawbar-trailer"} {...others} />);
}

export default Component;
