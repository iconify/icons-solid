import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1t84fd_a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n1t84fd_a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:gem-diamond"} {...others} />);
}

export default Component;
