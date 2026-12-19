import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r_4ksmoiv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r_4ksmoiv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:dashboard-5"} {...others} />);
}

export default Component;
