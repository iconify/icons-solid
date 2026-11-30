import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/na2wl_bqg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="na2wl_bqg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:kaniko-logo"} {...others} />);
}

export default Component;
