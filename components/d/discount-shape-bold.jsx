import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xjvcenb4v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xjvcenb4v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:discount-shape-bold"} {...others} />);
}

export default Component;
