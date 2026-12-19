import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tuhw6tzxn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tuhw6tzxn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:char-circle-number-8"} {...others} />);
}

export default Component;
