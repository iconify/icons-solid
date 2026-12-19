import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g55h6-bmi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g55h6-bmi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:album-arrow-right"} {...others} />);
}

export default Component;
