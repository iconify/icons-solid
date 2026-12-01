import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i0aw7j8my.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i0aw7j8my"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:creative-commons-by-filled"} {...others} />);
}

export default Component;
