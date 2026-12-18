import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xr9s8gbag.css';
import '../../css/y/yiww8n5na.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xr9s8gbag"/><path class="yiww8n5na"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:medical-file-duo-stroke"} {...others} />);
}

export default Component;
