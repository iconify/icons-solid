import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ya2dr_r3j.css';
import '../../css/h/hu-5kob6q.css';
import '../../css/g/g7vi_xbmu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ya2dr_r3j"/><path class="hu-5kob6q"/><path class="g7vi_xbmu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:users-round"} {...others} />);
}

export default Component;
