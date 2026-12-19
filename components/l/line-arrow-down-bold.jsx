import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pyo4371yl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pyo4371yl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:line-arrow-down-bold"} {...others} />);
}

export default Component;
