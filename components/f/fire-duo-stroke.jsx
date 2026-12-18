import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/ni6ko-bep.css';
import '../../css/n/n98wclb3b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ni6ko-bep"/><path class="n98wclb3b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:fire-duo-stroke"} {...others} />);
}

export default Component;
