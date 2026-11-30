import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wrfmqz56b.css';
import '../../css/o/olnsvobwf.css';
import '../../css/d/dooqx60fq.css';
import '../../css/y/ybgntz_nh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wrfmqz56b"/><path class="olnsvobwf"/><path class="dooqx60fq"/><path class="ybgntz_nh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:folder-pen-filled"} {...others} />);
}

export default Component;
