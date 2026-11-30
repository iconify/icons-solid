import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mwk_w4nny.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mwk_w4nny"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cheerio-logo-filled"} {...others} />);
}

export default Component;
