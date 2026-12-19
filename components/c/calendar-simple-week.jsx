import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dii5ujixt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dii5ujixt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:calendar-simple-week"} {...others} />);
}

export default Component;
