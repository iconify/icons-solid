import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u6j1tob4w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u6j1tob4w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:scale-outline-filled"} {...others} />);
}

export default Component;
