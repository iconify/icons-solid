import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/az6s7zknw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="az6s7zknw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:repeat-round-off"} {...others} />);
}

export default Component;
