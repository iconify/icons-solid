import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/at38rubho.css';
import '../../css/s/szt6wbc2w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="at38rubho"/><path class="szt6wbc2w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:tiktok-duo-stroke"} {...others} />);
}

export default Component;
