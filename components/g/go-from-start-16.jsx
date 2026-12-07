import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aaga4_c5d.css';

const viewBox = {"width":16,"height":16};
const content = `<path class="aaga4_c5d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qlementine-icons:go-from-start-16"} {...others} />);
}

export default Component;
