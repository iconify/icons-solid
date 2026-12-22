import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hr81y-p7q.css';
import '../../css/d/dmldkob2y.css';
import '../../css/s/skgsp0blq.css';
import '../../css/v/vxiq153yq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="hr81y-p7q"/><path class="dmldkob2y"/><path class="skgsp0blq"/><path class="vxiq153yq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-snow"} {...others} />);
}

export default Component;
