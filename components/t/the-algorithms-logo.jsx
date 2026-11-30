import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zibm6nbfv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zibm6nbfv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:the-algorithms-logo"} {...others} />);
}

export default Component;
