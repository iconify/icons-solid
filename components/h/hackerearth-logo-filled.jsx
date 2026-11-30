import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wf4m3ccns.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wf4m3ccns"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hackerearth-logo-filled"} {...others} />);
}

export default Component;
