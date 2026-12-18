import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/igjvn5bqa.css';
import '../../css/x/xub7-9lrh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="igjvn5bqa"/><path class="xub7-9lrh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:x-com-contrast"} {...others} />);
}

export default Component;
