import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f81id_79j.css';
import '../../css/e/en97ckham.css';
import '../../css/e/ei-b2bb3q.css';
import '../../css/d/djevpnz2v.css';
import '../../css/j/j6owi8box.css';
import '../../css/m/mo5ku-bhq.css';
import '../../css/y/y3gmpcuar.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f81id_79j"/><path class="en97ckham"/><path class="ei-b2bb3q"/><path class="djevpnz2v"/><path class="j6owi8box"/><path class="mo5ku-bhq"/><path class="y3gmpcuar"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shape-subtract-filled"} {...others} />);
}

export default Component;
