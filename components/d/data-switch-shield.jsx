import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q6ajfabxr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q6ajfabxr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:data-switch-shield"} {...others} />);
}

export default Component;
