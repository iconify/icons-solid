import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o21p_jglu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o21p_jglu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:message-square-arrow-down"} {...others} />);
}

export default Component;
