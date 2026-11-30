import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qw5-ff1mm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qw5-ff1mm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:apostrophe-logo-filled"} {...others} />);
}

export default Component;
