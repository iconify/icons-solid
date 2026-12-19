import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ova42kyfz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ova42kyfz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-block-align-horiz-right"} {...others} />);
}

export default Component;
