import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yom_tzbxy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yom_tzbxy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-add-bold"} {...others} />);
}

export default Component;
