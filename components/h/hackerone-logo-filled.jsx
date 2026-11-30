import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kxzqa4bou.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kxzqa4bou"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hackerone-logo-filled"} {...others} />);
}

export default Component;
