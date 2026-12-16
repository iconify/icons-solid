import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/th8gklbso.css';
import '../../css/s/sx9ud3z6b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary th8gklbso"/><path class="primary sx9ud3z6b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:kali-linux-duo"} {...others} />);
}

export default Component;
