import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ibxc2vb6d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ibxc2vb6d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-image-arrow-left"} {...others} />);
}

export default Component;
