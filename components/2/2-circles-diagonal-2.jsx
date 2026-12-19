import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cdxf_p5wx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cdxf_p5wx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:2-circles-diagonal-2"} {...others} />);
}

export default Component;
