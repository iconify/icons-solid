import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h8_aw9x-m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h8_aw9x-m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:stacked-horiz-end"} {...others} />);
}

export default Component;
