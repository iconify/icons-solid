import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/the-99bsq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="the-99bsq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:loss-function"} {...others} />);
}

export default Component;
