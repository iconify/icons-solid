import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/smpmel8wz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="smpmel8wz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:app-window-mac-minus"} {...others} />);
}

export default Component;
