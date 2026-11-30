import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y9kvcobdg.css';
import '../../css/p/pivljsfnt.css';
import '../../css/h/h_wxr0mdx.css';
import '../../css/x/xvfi1kb6k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y9kvcobdg"/><path class="pivljsfnt"/><path class="h_wxr0mdx"/><path class="xvfi1kb6k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cloud-backup-duotone"} {...others} />);
}

export default Component;
