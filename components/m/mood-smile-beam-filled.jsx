import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iuzh0ngot.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iuzh0ngot"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:mood-smile-beam-filled"} {...others} />);
}

export default Component;
