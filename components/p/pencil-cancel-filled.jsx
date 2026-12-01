import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ewqsv2ofu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ewqsv2ofu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:pencil-cancel-filled"} {...others} />);
}

export default Component;
