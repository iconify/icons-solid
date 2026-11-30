import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sx1mn_b4j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sx1mn_b4j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:forgejo-logo"} {...others} />);
}

export default Component;
