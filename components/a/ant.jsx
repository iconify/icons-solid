import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oa6vpjivc.css';
import '../../css/p/p8l4yj2fh.css';
import '../../css/a/apw6u5bjc.css';
import '../../css/b/b1xosfbtz.css';
import '../../css/i/i-l5gp2nv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oa6vpjivc wm-k"/><path class="p8l4yj2fh wm-k"/><path class="apw6u5bjc wm-k"/><path class="b1xosfbtz wm-a"/><path class="i-l5gp2nv wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:ant"} {...others} />);
}

export default Component;
