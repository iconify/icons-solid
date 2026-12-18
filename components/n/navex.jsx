import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h35-u8b3h.css';
import '../../css/s/s196xsb7z.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="h35-u8b3h"/><path class="s196xsb7z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:navex"} {...others} />);
}

export default Component;
