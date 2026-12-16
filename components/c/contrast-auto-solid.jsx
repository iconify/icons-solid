import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/il7wgu_pw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="il7wgu_pw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:contrast-auto-solid"} {...others} />);
}

export default Component;
