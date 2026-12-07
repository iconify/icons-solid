import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bo8_hwtss.css';

const viewBox = {"width":16,"height":16};
const content = `<path class="bo8_hwtss"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qlementine-icons:arrows-left-right-16"} {...others} />);
}

export default Component;
