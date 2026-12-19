import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ucj2j5bxz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ucj2j5bxz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:chevron-wide-up-s"} {...others} />);
}

export default Component;
