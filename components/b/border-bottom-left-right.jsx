import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t3auasb9c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t3auasb9c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:border-bottom-left-right"} {...others} />);
}

export default Component;
