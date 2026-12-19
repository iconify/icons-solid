import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ue8x_h3mz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ue8x_h3mz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:align-content-space-around"} {...others} />);
}

export default Component;
