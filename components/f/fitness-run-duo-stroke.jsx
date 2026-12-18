import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nu6xxnbvc.css';
import '../../css/m/mumqtpbms.css';
import '../../css/x/xn073e9wt.css';
import '../../css/d/drwl2gb5i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nu6xxnbvc"/><path class="mumqtpbms"/><path class="xn073e9wt"/><path class="drwl2gb5i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:fitness-run-duo-stroke"} {...others} />);
}

export default Component;
