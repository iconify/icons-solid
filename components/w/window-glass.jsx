import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zpqp8ub3d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zpqp8ub3d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:window-glass"} {...others} />);
}

export default Component;
