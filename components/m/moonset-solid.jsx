import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dam1o9_5e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dam1o9_5e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:moonset-solid"} {...others} />);
}

export default Component;
