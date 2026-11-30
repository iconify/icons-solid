import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/empxf0ahv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="empxf0ahv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zx-logo-filled"} {...others} />);
}

export default Component;
