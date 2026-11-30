import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tzr1a0tho.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tzr1a0tho"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:elementary-logo"} {...others} />);
}

export default Component;
