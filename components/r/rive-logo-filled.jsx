import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/ynvl2vb5s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ynvl2vb5s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rive-logo-filled"} {...others} />);
}

export default Component;
