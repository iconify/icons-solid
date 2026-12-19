import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yozb_ixex.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yozb_ixex"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:ship-wheel"} {...others} />);
}

export default Component;
