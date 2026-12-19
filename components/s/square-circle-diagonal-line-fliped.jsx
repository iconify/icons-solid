import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vza4grbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vza4grbgq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-circle-diagonal-line-fliped"} {...others} />);
}

export default Component;
