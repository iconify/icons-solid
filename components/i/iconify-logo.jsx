import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/em9tdnboh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="em9tdnboh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:iconify-logo"} {...others} />);
}

export default Component;
