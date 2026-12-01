import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nxfqq3ylz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nxfqq3ylz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:rating-18-plus-filled"} {...others} />);
}

export default Component;
