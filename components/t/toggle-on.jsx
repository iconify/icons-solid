import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l15s3kb_w.css';
import '../../css/j/j1cf41bzj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l15s3kb_w"/><path class="j1cf41bzj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:toggle-on"} {...others} />);
}

export default Component;
