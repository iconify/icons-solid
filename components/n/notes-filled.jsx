import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jlq-2sskg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jlq-2sskg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:notes-filled"} {...others} />);
}

export default Component;
