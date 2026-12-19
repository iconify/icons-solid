import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/woy0fwykm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="woy0fwykm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:flag-folded-star"} {...others} />);
}

export default Component;
