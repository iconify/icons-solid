import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qmvb7b42e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qmvb7b42e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:apache-storm-logo"} {...others} />);
}

export default Component;
