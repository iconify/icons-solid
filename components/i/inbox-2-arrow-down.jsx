import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vjw_p2qjr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vjw_p2qjr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:inbox-2-arrow-down"} {...others} />);
}

export default Component;
