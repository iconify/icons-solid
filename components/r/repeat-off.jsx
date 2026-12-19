import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a83l7ubbz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a83l7ubbz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:repeat-off"} {...others} />);
}

export default Component;
