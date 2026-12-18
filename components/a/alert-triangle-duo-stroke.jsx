import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t12tw_n4o.css';
import '../../css/d/dvgga9l2z.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t12tw_n4o"/><path class="dvgga9l2z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:alert-triangle-duo-stroke"} {...others} />);
}

export default Component;
