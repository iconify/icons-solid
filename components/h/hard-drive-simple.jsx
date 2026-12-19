import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/df3lcyb9b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="df3lcyb9b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:hard-drive-simple"} {...others} />);
}

export default Component;
