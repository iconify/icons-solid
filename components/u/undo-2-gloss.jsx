import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f4n3fyzma.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="f4n3fyzma"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:undo-2-gloss"} {...others} />);
}

export default Component;
