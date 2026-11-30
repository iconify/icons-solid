import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tn4kzzq2a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tn4kzzq2a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:jsdelivr-logo"} {...others} />);
}

export default Component;
