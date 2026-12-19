import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsezydqjd.css';
import '../../css/x/x6n26nbht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vsezydqjd"/><path class="x6n26nbht"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shapes-2-broken"} {...others} />);
}

export default Component;
