import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hfdv46ima.css';
import '../../css/m/m4q53ybpg.css';
import '../../css/a/arnkbaclc.css';
import '../../css/e/e1k5kzb-m.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="hfdv46ima"/><path class="m4q53ybpg"/><path class="arnkbaclc"/><path class="e1k5kzb-m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tg-4x3"} {...others} />);
}

export default Component;
