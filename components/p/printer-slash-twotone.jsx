import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ot_fsks8w.css';
import '../../css/a/a9270yd7c.css';
import '../../css/o/otevhbj2c.css';
import '../../css/w/wx9dkhb4e.css';
import '../../css/p/p7fdmab5m.css';
import '../../css/q/qz1wlw9mb.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ot_fsks8w"/><path class="a9270yd7c"/><path class="otevhbj2c"/><path class="wx9dkhb4e"/><path class="p7fdmab5m"/><path class="qz1wlw9mb"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:printer-slash-twotone"} {...others} />);
}

export default Component;
