import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vin60cizm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vin60cizm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:alpine-linux-logo-filled"} {...others} />);
}

export default Component;
