import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/by8_7-bxp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="by8_7-bxp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:flag-pointed-line-up"} {...others} />);
}

export default Component;
