import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h4bn-wygx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h4bn-wygx primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:cloudflare-duotone"} {...others} />);
}

export default Component;
