import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ilm_5ibuz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ilm_5ibuz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:rating-21-plus-filled"} {...others} />);
}

export default Component;
