import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wdshwk96k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wdshwk96k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-dot-diagonal-line"} {...others} />);
}

export default Component;
