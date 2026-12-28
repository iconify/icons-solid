import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hbii261do.css';
import '../../css/m/mrqxlbbqe.css';
import '../../css/a/ah_xfzdks.css';
import '../../css/g/gi9j6vb-u.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="hbii261do"/><path class="mrqxlbbqe"/><path class="ah_xfzdks"/><path class="gi9j6vb-u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tz-4x3"} {...others} />);
}

export default Component;
