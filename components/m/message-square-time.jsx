import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z75v7ub3f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z75v7ub3f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:message-square-time"} {...others} />);
}

export default Component;
