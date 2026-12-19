import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ayz_px69o.css';
import '../../css/e/et7bcebbf.css';
import '../../css/s/sv6hbzbzi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ayz_px69o"/><path class="et7bcebbf"/><path class="sv6hbzbzi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-star-twotone"} {...others} />);
}

export default Component;
