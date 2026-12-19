import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fz8h_tbrr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fz8h_tbrr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shield-settings"} {...others} />);
}

export default Component;
