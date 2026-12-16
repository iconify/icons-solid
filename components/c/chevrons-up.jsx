import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p4y4r_z0i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p4y4r_z0i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:chevrons-up"} {...others} />);
}

export default Component;
