import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qorh30pei.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qorh30pei"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:alibaba-cloud-logo-filled"} {...others} />);
}

export default Component;
