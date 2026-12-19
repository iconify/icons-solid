import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yrsvcd7zy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yrsvcd7zy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:puzzle-bulk"} {...others} />);
}

export default Component;
