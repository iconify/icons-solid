import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xd_cw2bgm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xd_cw2bgm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:moon-waning-quarter"} {...others} />);
}

export default Component;
