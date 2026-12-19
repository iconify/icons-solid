import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kf3e4cqjg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kf3e4cqjg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:user-settings"} {...others} />);
}

export default Component;
