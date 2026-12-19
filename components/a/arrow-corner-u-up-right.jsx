import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y68mqtx-l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y68mqtx-l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:arrow-corner-u-up-right"} {...others} />);
}

export default Component;
