import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/wve3ggbyb.css';
import '../../css/n/nz84u-b6z.css';
import '../../css/g/gdep8sb6h.css';
import '../../css/f/f4ey3jnih.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="wve3ggbyb"/><path class="nz84u-b6z"/></g><path class="gdep8sb6h"/><path class="f4ey3jnih"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-cloud-duotone"} {...others} />);
}

export default Component;
