import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l3m_4swdj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l3m_4swdj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:nodejs-logo"} {...others} />);
}

export default Component;
