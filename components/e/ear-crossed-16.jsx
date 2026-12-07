import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ru1sz1pwr.css';
import '../../css/o/oz2lvh4je.css';

const viewBox = {"width":16,"height":16};
const content = `<path class="ru1sz1pwr"/><path class="oz2lvh4je"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qlementine-icons:ear-crossed-16"} {...others} />);
}

export default Component;
