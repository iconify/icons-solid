import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bvj0sgnbd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bvj0sgnbd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:corner-fat-right-down"} {...others} />);
}

export default Component;
