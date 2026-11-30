import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qchs8gx2i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qchs8gx2i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:asciinema-logo-filled"} {...others} />);
}

export default Component;
