import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i67jj_kii.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i67jj_kii"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:wheel-filled"} {...others} />);
}

export default Component;
