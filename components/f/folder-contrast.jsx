import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/quek7ybvd.css';
import '../../css/n/naa3arbyb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="quek7ybvd"/><path class="naa3arbyb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:folder-contrast"} {...others} />);
}

export default Component;
