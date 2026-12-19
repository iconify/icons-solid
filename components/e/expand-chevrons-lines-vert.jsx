import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_eo5-38s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="t_eo5-38s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:expand-chevrons-lines-vert"} {...others} />);
}

export default Component;
