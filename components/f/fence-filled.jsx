import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qwm19cbhs.css';
import '../../css/x/xjsvjlbvy.css';
import '../../css/e/e67vv6jfa.css';
import '../../css/g/gy-44g28i.css';
import '../../css/q/qj3k4w0sx.css';
import '../../css/q/qu36j2bag.css';
import '../../css/s/sjot3p-qh.css';
import '../../css/g/gvrt4uy8i.css';
import '../../css/a/aoxrbobxu.css';
import '../../css/x/xcmv4p3wu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qwm19cbhs"/><path class="xjsvjlbvy"/><path class="e67vv6jfa"/><path class="gy-44g28i"/><path class="qj3k4w0sx"/><path class="qu36j2bag"/><path class="sjot3p-qh"/><path class="gvrt4uy8i"/><path class="aoxrbobxu"/><path class="xcmv4p3wu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fence-filled"} {...others} />);
}

export default Component;
