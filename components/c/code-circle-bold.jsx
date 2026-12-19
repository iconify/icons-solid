import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vp4yylb5m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vp4yylb5m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:code-circle-bold"} {...others} />);
}

export default Component;
