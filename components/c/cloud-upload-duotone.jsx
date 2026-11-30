import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k-3ng_syv.css';
import '../../css/e/e7fjltb5i.css';
import '../../css/a/a523h9bda.css';
import '../../css/s/shsqszbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k-3ng_syv"/><path class="e7fjltb5i"/><path class="a523h9bda"/><path class="shsqszbcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cloud-upload-duotone"} {...others} />);
}

export default Component;
