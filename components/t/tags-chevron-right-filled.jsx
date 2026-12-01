import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/otj4wr99s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="otj4wr99s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:tags-chevron-right-filled"} {...others} />);
}

export default Component;
