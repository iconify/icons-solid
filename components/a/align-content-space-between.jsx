import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/otx3q6_vy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="otx3q6_vy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:align-content-space-between"} {...others} />);
}

export default Component;
