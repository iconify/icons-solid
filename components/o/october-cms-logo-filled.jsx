import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/glr94rbjk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="glr94rbjk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:october-cms-logo-filled"} {...others} />);
}

export default Component;
