import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g9mp-8blo.css';
import '../../css/s/s86otnp9a.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g9mp-8blo wm-shadow"/><path class="s86otnp9a wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:signal-zero"} {...others} />);
}

export default Component;
