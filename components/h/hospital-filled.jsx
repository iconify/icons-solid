import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/oiz56qbex.css';
import '../../css/h/hnzshmbtp.css';
import '../../css/z/zn0wl8guj.css';
import '../../css/j/jkmyuybhc.css';
import '../../css/b/bs7qipb-w.css';
import '../../css/i/iosag-ytp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGT8nt1bMI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oiz56qbex"/><path class="hnzshmbtp"/><path class="zn0wl8guj"/></mask><g mask="url(#SVGT8nt1bMI)"><path class="jkmyuybhc"/></g><path class="bs7qipb-w"/><path class="iosag-ytp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hospital-filled"} {...others} />);
}

export default Component;
