import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fpwrfcz-k.css';
import '../../css/s/sajopdbbd.css';
import '../../css/c/c5iyckfjd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fpwrfcz-k"/><path class="sajopdbbd"/><path class="c5iyckfjd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:x-com-duo-solid"} {...others} />);
}

export default Component;
