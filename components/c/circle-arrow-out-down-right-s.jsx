import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hx-b_wn-z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hx-b_wn-z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-arrow-out-down-right-s"} {...others} />);
}

export default Component;
