import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w9v-s3jtb.css';
import '../../css/k/k_vmy-mry.css';
import '../../css/a/a3a1e9pjs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="w9v-s3jtb"/><path class="k_vmy-mry"/><path class="a3a1e9pjs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:chef-hat-duotone"} {...others} />);
}

export default Component;
